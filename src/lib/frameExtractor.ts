import type { MotionStats } from '../types/asset';
import { computeBorderFloodFillMask } from './localMatting';
import { createMotionStatsAccumulator } from './motionAnalyzer';
import { startPerfMeasure, type PerfSpan } from './perfMetrics';
import {
  buildDecodePlan,
  createAbortError,
  mountHiddenVideo,
  probeFirstFramePts,
  pumpFrames,
  releaseVideoResource,
  seekTo,
  VideoPumpFallbackError,
  type PumpableVideoElement,
} from './videoFramePump';

const THUMB_W = 90;
const THUMB_H = 160;
const LOAD_VIDEO_TIMEOUT_MS = 15_000;
const MAX_ENCODE_CONCURRENCY = 2;

export type FrameEncodeMime = 'image/webp' | 'image/jpeg';

export interface ExtractFramesOptions {
  width?: number;
  height?: number;
  quality?: number;
  blend?: boolean;
  /** 预烘焙透明背景（仅在浏览器支持编码透明 WebP 时生效；iOS JPEG 回退时跳过） */
  cutout?: boolean;
  cutoutTolerance?: number;
  cutoutFeather?: boolean;
}

function applyBorderCutoutToCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  tolerance: number,
  feather: boolean
): void {
  const imgData = ctx.getImageData(0, 0, width, height);
  const { alphaMask } = computeBorderFloodFillMask(
    imgData.data,
    width,
    height,
    tolerance,
    undefined,
    feather
  );
  const d = imgData.data;
  for (let i = 0; i < alphaMask.length; i++) {
    d[i * 4 + 3] = alphaMask[i];
  }
  ctx.putImageData(imgData, 0, 0);
}

export interface PreviewSnapshot {
  frameIdx: number;
  dataUrl: string;
}

interface CanvasSlot {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
}

const videoUnmountMap = new WeakMap<HTMLVideoElement, () => void>();

/**
 * 内部解码钩子，便于单测对 pump / seek 回退路径做 spy 断言。
 */
export const videoDecodeHooks = {
  pumpFrames,
  seekTo,
};

function makeCanvas(
  w: number,
  h: number,
  willReadFrequently = false
): CanvasSlot {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = willReadFrequently
    ? canvas.getContext('2d', { willReadFrequently: true })
    : canvas.getContext('2d');
  if (!ctx) throw new Error('浏览器不支持 Canvas 2D 上下文');
  return { canvas, ctx };
}

function releaseCanvas(canvas: HTMLCanvasElement | null | undefined): void {
  if (!canvas) return;
  try {
    canvas.width = 0;
    canvas.height = 0;
  } catch {
    // ignore
  }
}

export function releaseLoadedVideo(video: HTMLVideoElement, url?: string): void {
  const unmount = videoUnmountMap.get(video);
  videoUnmountMap.delete(video);
  releaseVideoResource(video, url, unmount);
}

/**
 * 探测当前浏览器是否真正支持 Canvas WebP 编码；
 * iOS Safari 会将 toDataURL('image/webp') 静默降级为 PNG，此处统一降级为 'image/jpeg'。
 */
export function detectFrameEncodeFormat(): FrameEncodeMime {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    return 'image/jpeg';
  }
  let canvas: HTMLCanvasElement | null = null;
  try {
    canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const dataUrl = canvas.toDataURL('image/webp');
    if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/webp')) {
      return 'image/webp';
    }
    return 'image/jpeg';
  } catch {
    return 'image/jpeg';
  } finally {
    releaseCanvas(canvas);
  }
}

export function mapFrameEncodeQuality(mime: FrameEncodeMime, quality: number): number {
  const clamped = Math.max(0.1, Math.min(1, Number.isFinite(quality) ? quality : 0.8));
  if (mime === 'image/jpeg') {
    return Math.min(0.92, clamped + 0.02);
  }
  return clamped;
}

function toBlobAsync(
  canvas: HTMLCanvasElement,
  mime: FrameEncodeMime,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      canvas.toBlob((blob) => resolve(blob), mime, quality);
    } catch {
      resolve(null);
    }
  });
}

function isPngMime(type?: string): boolean {
  return (type || '').toLowerCase().includes('png');
}

function isWebpMime(type?: string): boolean {
  return (type || '').toLowerCase().includes('webp');
}

function isJpegMime(type?: string): boolean {
  const lower = (type || '').toLowerCase();
  return lower.includes('jpeg') || lower.includes('jpg');
}

/**
 * 将 Canvas 编码为 WebP 或 JPEG 帧；绝不将 PNG 当帧输出（WebP 静默产出 PNG 时自动降级 JPEG，
 * 若 JPEG 也失败或产出 PNG 则直接抛错）。
 */
export async function canvasToFrameBlob(
  canvas: HTMLCanvasElement,
  mime: FrameEncodeMime,
  quality: number
): Promise<Blob> {
  if (mime === 'image/webp') {
    const webpQuality = mapFrameEncodeQuality('image/webp', quality);
    const webpBlob = await toBlobAsync(canvas, 'image/webp', webpQuality);
    if (webpBlob && isWebpMime(webpBlob.type) && !isPngMime(webpBlob.type)) {
      return webpBlob;
    }
  }

  const jpegQuality = mapFrameEncodeQuality('image/jpeg', quality);
  const jpegBlob = await toBlobAsync(canvas, 'image/jpeg', jpegQuality);
  if (!jpegBlob || isPngMime(jpegBlob.type) || !isJpegMime(jpegBlob.type)) {
    throw new Error('导出 JPEG 帧失败：浏览器无法编码非 PNG 帧格式');
  }
  return jpegBlob;
}

export interface LoadVideoOptions {
  timeoutMs?: number;
  nudgeDelayMs?: number;
  seekFallbackMs?: number;
  zeroStateNudgeMs?: number;
}

/**
 * 嗅探视频容器魔数并补全正确的 `video/*` MIME 类型；
 * 若服务器错误返回了 JSON / HTML 错误页则立即抛错，避免傻等首帧超时。
 */
export async function normalizeVideoBlob(blob: Blob): Promise<Blob> {
  const existingType = (blob.type || '').toLowerCase();
  let bytes: Uint8Array | null = null;
  if (typeof blob.slice === 'function') {
    try {
      const head = await blob.slice(0, 16).arrayBuffer();
      bytes = new Uint8Array(head);
    } catch {
      bytes = null;
    }
  }

  if (bytes && bytes.length > 0 && !existingType.startsWith('video/') && blob.size < 256 * 1024) {
    let ascii = '';
    for (let i = 0; i < bytes.length; i++) {
      ascii += String.fromCharCode(bytes[i]);
    }
    const trimmed = ascii.trimStart().toLowerCase();
    if (
      trimmed.startsWith('{') ||
      trimmed.startsWith('[') ||
      trimmed.startsWith('<!doctype') ||
      trimmed.startsWith('<html') ||
      trimmed.startsWith('<?xml')
    ) {
      throw new Error(
        '下载到的内容不是有效视频文件（服务器可能返回了错误页面或 JSON），请重试或下载原链接检查。'
      );
    }
  }

  if (existingType.startsWith('video/')) {
    return blob;
  }

  let detectedMime = 'video/mp4';
  if (bytes) {
    if (
      bytes.length >= 12 &&
      bytes[4] === 0x66 && // f
      bytes[5] === 0x74 && // t
      bytes[6] === 0x79 && // y
      bytes[7] === 0x70    // p
    ) {
      const isQt =
        bytes[8] === 0x71 && // q
        bytes[9] === 0x74 && // t
        bytes[10] === 0x20 &&
        bytes[11] === 0x20;
      detectedMime = isQt ? 'video/quicktime' : 'video/mp4';
    } else if (
      bytes.length >= 4 &&
      bytes[0] === 0x1a &&
      bytes[1] === 0x45 &&
      bytes[2] === 0xdf &&
      bytes[3] === 0xa3
    ) {
      detectedMime = 'video/webm';
    } else if (
      bytes.length >= 4 &&
      bytes[0] === 0x4f && // O
      bytes[1] === 0x67 && // g
      bytes[2] === 0x67 && // g
      bytes[3] === 0x53    // S
    ) {
      detectedMime = 'video/ogg';
    }
  }

  return new Blob([blob], { type: detectedMime });
}

/**
 * 若当前标签页处于后台（hidden），暂缓启动硬件解码与超时倒计时，
 * 等用户切回前台后再继续，防止长时间视频生成期间切后台触发假超时。
 */
export function waitForPageVisible(
  signal?: AbortSignal,
  onWaiting?: () => void
): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(createAbortError());
  }
  if (
    typeof document === 'undefined' ||
    document.visibilityState !== 'hidden' ||
    typeof document.addEventListener !== 'function'
  ) {
    return Promise.resolve();
  }

  onWaiting?.();
  return new Promise<void>((resolve, reject) => {
    let settled = false;
    const cleanup = () => {
      document.removeEventListener('visibilitychange', onVis);
      signal?.removeEventListener('abort', onAbort);
    };
    const onVis = () => {
      if (settled || document.visibilityState === 'hidden') return;
      settled = true;
      cleanup();
      resolve();
    };
    const onAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(createAbortError());
    };
    document.addEventListener('visibilitychange', onVis);
    signal?.addEventListener('abort', onAbort, { once: true });
    // Re-check in case visibility flipped synchronously before attaching listener
    if (document.visibilityState !== 'hidden') {
      onVis();
    }
  });
}

export async function loadVideoFromBlob(
  src: Blob,
  signal?: AbortSignal,
  opts?: LoadVideoOptions
): Promise<{
  video: HTMLVideoElement;
  url: string;
  width: number;
  height: number;
  duration: number;
  /** 第 0 帧的 PTS（秒）：MP4 首帧 PTS 常为 1/fps，精确 seek 必须带上它 */
  pts0: number;
}> {
  if (signal?.aborted) {
    throw createAbortError();
  }

  await waitForPageVisible(signal);
  if (signal?.aborted) {
    throw createAbortError();
  }

  const normalizedSrc = await normalizeVideoBlob(src);
  if (signal?.aborted) {
    throw createAbortError();
  }

  const timeoutMs = opts?.timeoutMs ?? LOAD_VIDEO_TIMEOUT_MS;
  const nudgeDelayMs = opts?.nudgeDelayMs ?? 150;
  const seekFallbackMs = opts?.seekFallbackMs ?? 1200;
  const zeroStateNudgeMs =
    opts?.zeroStateNudgeMs ?? Math.min(2000, Math.max(50, Math.floor(timeoutMs / 3)));

  const url = URL.createObjectURL(normalizedSrc);
  const video = document.createElement('video');
  video.muted = true;
  try {
    video.defaultMuted = true;
  } catch {
    // ignore read-only in minimal mocks
  }
  video.setAttribute?.('muted', '');
  video.playsInline = true;
  video.setAttribute?.('playsinline', '');
  video.setAttribute?.('webkit-playsinline', '');
  video.preload = 'auto';

  const unmount = mountHiddenVideo(video);
  videoUnmountMap.set(video, unmount);
  video.src = url;
  try {
    video.load?.();
  } catch {
    // ignore in minimal mocks
  }

  try {
    let wasNudged = false;
    if (video.readyState < 2) {
      await new Promise<void>((resolve, reject) => {
        let settled = false;
        let metadataLoaded = video.readyState >= 1;
        let nudgedByPlay = false;
        let nudgedBySeek = false;
        let nudgeTimer: ReturnType<typeof setTimeout> | null = null;
        let seekFallbackTimer: ReturnType<typeof setTimeout> | null = null;
        let zeroStateTimer: ReturnType<typeof setTimeout> | null = null;
        let timeoutTimer: ReturnType<typeof setTimeout> | null = null;

        const clearTimer = (t: ReturnType<typeof setTimeout> | null) => {
          if (t !== null) {
            globalThis.clearTimeout(t);
          }
          return null;
        };

        const cleanup = () => {
          video.removeEventListener('loadedmetadata', onLoadedMetadata);
          video.removeEventListener('loadeddata', onLoadedData);
          video.removeEventListener('canplay', onCanPlay);
          video.removeEventListener('seeked', onSeeked);
          video.removeEventListener('error', onErr);
          signal?.removeEventListener('abort', onAbort);
          nudgeTimer = clearTimer(nudgeTimer);
          seekFallbackTimer = clearTimer(seekFallbackTimer);
          zeroStateTimer = clearTimer(zeroStateTimer);
          timeoutTimer = clearTimer(timeoutTimer);
        };

        const resolveReady = () => {
          if (settled) return;
          settled = true;
          cleanup();
          if (nudgedByPlay) {
            try {
              video.pause?.();
            } catch {
              // ignore
            }
          }
          wasNudged = nudgedByPlay || nudgedBySeek;
          resolve();
        };

        const triggerSeekNudge = () => {
          if (settled || nudgedBySeek || (!metadataLoaded && video.readyState < 1)) return;
          nudgedBySeek = true;
          seekFallbackTimer = clearTimer(seekFallbackTimer);
          try {
            video.pause?.();
          } catch {
            // ignore
          }
          const nudgeTime =
            Number.isFinite(video.duration) && video.duration > 0.02 ? 0.001 : 0;
          try {
            video.currentTime = nudgeTime;
          } catch {
            // ignore
          }
        };

        const triggerPlayNudge = () => {
          if (settled || nudgedByPlay || video.readyState >= 2) return;
          nudgedByPlay = true;
          nudgeTimer = clearTimer(nudgeTimer);
          zeroStateTimer = clearTimer(zeroStateTimer);
          seekFallbackTimer = globalThis.setTimeout(() => {
            seekFallbackTimer = null;
            if (!settled && video.readyState < 2) {
              triggerSeekNudge();
            }
          }, seekFallbackMs);

          try {
            const ret = video.play?.();
            if (ret && typeof (ret as Promise<void>).then === 'function') {
              (ret as Promise<void>).then(
                () => {
                  if (!settled && video.readyState >= 2) {
                    resolveReady();
                  }
                },
                () => {
                  if (!settled && video.readyState < 2) {
                    triggerSeekNudge();
                  }
                }
              );
            }
          } catch {
            if (!settled && video.readyState < 2) {
              triggerSeekNudge();
            }
          }
        };

        const scheduleNudgeIfNeeded = () => {
          if (
            settled ||
            nudgedByPlay ||
            nudgedBySeek ||
            nudgeTimer !== null ||
            video.readyState >= 2
          ) {
            return;
          }
          nudgeTimer = globalThis.setTimeout(() => {
            nudgeTimer = null;
            if (!settled && video.readyState < 2) {
              triggerPlayNudge();
            }
          }, nudgeDelayMs);
        };

        const onLoadedMetadata = () => {
          metadataLoaded = true;
          zeroStateTimer = clearTimer(zeroStateTimer);
          if (video.readyState >= 2) {
            resolveReady();
          } else if (nudgedByPlay && !nudgedBySeek) {
            triggerSeekNudge();
          } else {
            scheduleNudgeIfNeeded();
          }
        };

        const onLoadedData = () => {
          resolveReady();
        };

        const onCanPlay = () => {
          if (video.readyState < 2) return;
          resolveReady();
        };

        const onSeeked = () => {
          if (!nudgedBySeek || settled) return;
          if (video.readyState >= 2) {
            resolveReady();
          } else if (
            metadataLoaded &&
            Number.isFinite(video.duration) &&
            video.duration > 0.1 &&
            (video.videoWidth > 0 || video.videoHeight > 0)
          ) {
            resolveReady();
          }
        };

        const onErr = () => {
          if (settled) return;
          settled = true;
          cleanup();
          reject(
            new Error('无法读取该视频文件，请确认格式为标准 MP4 / WebM（H.264 / VP9）。')
          );
        };

        const onAbort = () => {
          if (settled) return;
          settled = true;
          cleanup();
          reject(createAbortError());
        };

        zeroStateTimer = globalThis.setTimeout(() => {
          zeroStateTimer = null;
          if (!settled && video.readyState === 0) {
            triggerPlayNudge();
          }
        }, zeroStateNudgeMs);

        timeoutTimer = globalThis.setTimeout(() => {
          if (settled) return;
          settled = true;
          cleanup();
          console.warn('[mawari] loadVideoFromBlob timeout', {
            readyState: video.readyState,
            networkState: video.networkState,
            metadataLoaded,
            nudgedByPlay,
            nudgedBySeek,
            videoWidth: video.videoWidth,
            videoHeight: video.videoHeight,
            duration: video.duration,
            blobSize: src.size,
            blobType: src.type,
          });
          if (metadataLoaded && video.videoWidth === 0 && video.videoHeight === 0) {
            reject(
              new Error(
                '视频编码可能不受当前浏览器支持（无有效画面轨），请更换为标准 H.264 MP4 视频。'
              )
            );
          } else {
            reject(new Error('视频首帧加载超时，请重试或更换视频文件。'));
          }
        }, timeoutMs);

        video.addEventListener('loadedmetadata', onLoadedMetadata);
        video.addEventListener('loadeddata', onLoadedData);
        video.addEventListener('canplay', onCanPlay);
        video.addEventListener('seeked', onSeeked);
        video.addEventListener('error', onErr);
        signal?.addEventListener('abort', onAbort, { once: true });

        if (video.readyState >= 2) {
          resolveReady();
        } else if (video.readyState >= 1) {
          metadataLoaded = true;
          scheduleNudgeIfNeeded();
        }
      });
    }

    if (signal?.aborted) {
      throw createAbortError();
    }

    const duration = video.duration;
    if (!Number.isFinite(duration) || duration <= 0.1) {
      throw new Error('视频时长无效，无法抽取 360° 帧。');
    }

    if (wasNudged && video.currentTime > 0.002) {
      try {
        await seekTo(video, 0, signal, 1500);
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          throw err;
        }
      }
    }

    const pts0 = await probeFirstFramePts(video, signal);

    return {
      video,
      url,
      width: video.videoWidth || 720,
      height: video.videoHeight || 1280,
      duration,
      pts0,
    };
  } catch (err) {
    releaseLoadedVideo(video, url);
    throw err;
  }
}

/**
 * 在浏览器本地单遍顺序扫描（必要时精确 seek 回退）分析视频运动曲线，
 * 流式计算 diffPrev / diffTo0 并仅保留 ~30 帧抽样用于旋转方向检测，同时采集 6 张预览图。
 */
export async function analyzeVideoMotion(
  videoBlob: Blob,
  fps = 24,
  onProgress?: (ratio: number, current: number, total: number) => void,
  signal?: AbortSignal
): Promise<{
  stats: MotionStats;
  videoWidth: number;
  videoHeight: number;
  duration: number;
  previewSnapshots: PreviewSnapshot[];
}> {
  const perfSpan = startPerfMeasure('mawari:video-analyze');
  const loaded = await loadVideoFromBlob(videoBlob, signal);
  const { video, url, width: videoWidth, height: videoHeight, duration, pts0 } = loaded;

  // Grayscale thumbnail canvas reads pixels via getImageData → explicitly willReadFrequently: true
  const thumb = makeCanvas(THUMB_W, THUMB_H, true);

  // Use exact frame count capped at 360 for very long clips
  const rawTotal = Math.max(8, Math.round(duration * fps));
  const total = Math.min(rawTotal, 360);
  const effectiveFps = total / duration;

  // Pick 6 evenly spaced keyframe indices to capture color previews during the same pass
  const snapW = 135;
  const snapH = Math.max(64, Math.round((videoHeight / Math.max(1, videoWidth)) * snapW));
  const snap = makeCanvas(snapW, snapH, false);
  const snapMime = detectFrameEncodeFormat();
  const snapQuality = snapMime === 'image/webp' ? 0.72 : 0.75;
  const snapIndices = new Set(
    [0, 0.2, 0.4, 0.6, 0.8, 1].map((r) => Math.round((total - 1) * r))
  );

  const grayScratch = new Float32Array(THUMB_W * THUMB_H);
  const accumulator = createMotionStatsAccumulator({
    width: THUMB_W,
    height: THUMB_H,
    expectedTotal: total,
  });
  let previewSnapshots: PreviewSnapshot[] = [];
  let mode: 'pump' | 'seek' = 'pump';

  const captureCurrentVideoFrame = (
    vid: PumpableVideoElement | HTMLVideoElement,
    indices: number[]
  ) => {
    thumb.ctx.drawImage(vid as CanvasImageSource, 0, 0, THUMB_W, THUMB_H);
    const px = thumb.ctx.getImageData(0, 0, THUMB_W, THUMB_H).data;
    for (let p = 0, j = 0; p < px.length; p += 4, j++) {
      grayScratch[j] = 0.299 * px[p] + 0.587 * px[p + 1] + 0.114 * px[p + 2];
    }

    let snapDataUrl: string | null = null;
    for (let k = 0; k < indices.length; k++) {
      const idx = indices[k];
      accumulator.pushFrame(grayScratch);

      if (snapIndices.has(idx)) {
        if (snapDataUrl === null) {
          snap.ctx.drawImage(vid as CanvasImageSource, 0, 0, snapW, snapH);
          let dataUrl = snap.canvas.toDataURL(snapMime, snapQuality);
          if (snapMime === 'image/webp' && !dataUrl.startsWith('data:image/webp')) {
            dataUrl = snap.canvas.toDataURL('image/jpeg', 0.75);
          }
          snapDataUrl = dataUrl;
        }
        previewSnapshots.push({ frameIdx: idx, dataUrl: snapDataUrl });
      }

      const doneCount = accumulator.getFrameCount();
      onProgress?.(doneCount / total, doneCount, total);
    }
  };

  try {
    const pumpTargetTimes = Array.from({ length: total }, (_, i) =>
      Math.min(duration - 0.001, i / effectiveFps)
    );
    const plan = buildDecodePlan(pumpTargetTimes);

    const pumpResult = await videoDecodeHooks.pumpFrames(
      video,
      plan,
      (hit, vid) => {
        captureCurrentVideoFrame(vid, hit.indices);
      },
      {
        fps: effectiveFps,
        duration,
        signal,
      }
    );

    if (!pumpResult.ok || accumulator.getFrameCount() !== total) {
      mode = 'seek';
      accumulator.reset();
      previewSnapshots = [];

      for (let i = 0; i < total; i++) {
        if (signal?.aborted) {
          throw createAbortError();
        }
        const t = Math.min(duration - 0.001, pts0 + (i + 1.5) / effectiveFps);
        await videoDecodeHooks.seekTo(video, t, signal);
        captureCurrentVideoFrame(video, [i]);
      }
    }
  } finally {
    releaseCanvas(thumb.canvas);
    releaseCanvas(snap.canvas);
    releaseLoadedVideo(video, url);
  }

  const stats = accumulator.finalize(effectiveFps, duration);
  perfSpan.finish({
    frames: total,
    format: snapMime,
    extra: { mode, sampledForSpin: accumulator.getSampledFrameCount() },
  });

  return {
    stats,
    videoWidth,
    videoHeight,
    duration,
    previewSnapshots,
  };
}

class FrameEncodePipeline {
  private readonly slots: CanvasSlot[];
  private readonly freeSlots: CanvasSlot[];
  private readonly inFlight = new Set<Promise<void>>();
  private mime: FrameEncodeMime;
  private readonly quality: number;
  private firstError: unknown = null;
  private uniqueEncodedCount = 0;
  private uniqueEncodedBytes = 0;
  private encodeSpan: PerfSpan | null = null;
  private generation = 0;

  constructor(
    w: number,
    h: number,
    mime: FrameEncodeMime,
    quality: number,
    willReadFrequently = false
  ) {
    this.slots = Array.from({ length: MAX_ENCODE_CONCURRENCY }, () =>
      makeCanvas(w, h, willReadFrequently)
    );
    this.freeSlots = [...this.slots];
    this.mime = mime;
    this.quality = quality;
  }

  getMime(): FrameEncodeMime {
    return this.mime;
  }

  getUniqueEncodedStats(): { uniqueBlobs: number; uniqueBytes: number } {
    return {
      uniqueBlobs: this.uniqueEncodedCount,
      uniqueBytes: this.uniqueEncodedBytes,
    };
  }

  tryAcquireSlot(): CanvasSlot | null {
    if (this.firstError) {
      throw this.firstError;
    }
    return this.freeSlots.shift() ?? null;
  }

  async acquireSlot(signal?: AbortSignal): Promise<CanvasSlot> {
    while (true) {
      if (signal?.aborted) {
        throw createAbortError();
      }
      if (this.firstError) {
        throw this.firstError;
      }
      const slot = this.freeSlots.shift();
      if (slot) return slot;
      if (this.inFlight.size === 0) {
        throw new Error('编码流水线状态异常：无可用画布槽位');
      }
      await Promise.race(this.inFlight);
    }
  }

  submit(
    slot: CanvasSlot,
    targetIndices: number[],
    onEncoded: (blob: Blob, indices: number[]) => void
  ): void {
    if (!this.encodeSpan) {
      this.encodeSpan = startPerfMeasure('mawari:frame-encode');
    }
    const gen = this.generation;
    const task = canvasToFrameBlob(slot.canvas, this.mime, this.quality)
      .then((blob) => {
        if (gen !== this.generation) return;
        if (this.mime === 'image/webp' && isJpegMime(blob.type)) {
          this.mime = 'image/jpeg';
        }
        this.uniqueEncodedCount++;
        this.uniqueEncodedBytes += blob.size;
        onEncoded(blob, targetIndices);
      })
      .catch((err) => {
        if (gen !== this.generation) return;
        if (!this.firstError) {
          this.firstError = err;
        }
      })
      .finally(() => {
        this.inFlight.delete(task);
        this.freeSlots.push(slot);
      });

    this.inFlight.add(task);
  }

  async drainAndReset(): Promise<void> {
    this.generation++;
    while (this.inFlight.size > 0) {
      await Promise.allSettled(Array.from(this.inFlight));
    }
    this.firstError = null;
    this.uniqueEncodedCount = 0;
    this.uniqueEncodedBytes = 0;
    this.encodeSpan = null;
  }

  async flush(
    totalFrameCount: number,
    getTotalFrameBytes?: () => number
  ): Promise<void> {
    while (this.inFlight.size > 0) {
      await Promise.allSettled(Array.from(this.inFlight));
    }
    if (this.firstError) {
      throw this.firstError;
    }
    if (this.encodeSpan) {
      const totalBytes = getTotalFrameBytes
        ? getTotalFrameBytes()
        : this.uniqueEncodedBytes;
      this.encodeSpan.finish({
        frames: totalFrameCount,
        format: this.mime,
        bytes: totalBytes,
        extra: {
          uniqueEncodedBlobs: this.uniqueEncodedCount,
          uniqueEncodedBytes: this.uniqueEncodedBytes,
        },
      });
      this.encodeSpan = null;
    }
  }

  async dispose(): Promise<void> {
    this.generation++;
    while (this.inFlight.size > 0) {
      await Promise.allSettled(Array.from(this.inFlight));
    }
    for (const slot of this.slots) {
      releaseCanvas(slot.canvas);
    }
  }
}

interface BlendOutputGroup {
  lo: number;
  alpha: number;
  outputIndices: number[];
}

/**
 * 按重采样小数帧号导出 540x960（默认等比缩放）WebP/JPEG 帧序列：
 * - 单遍顺序解码（rVFC 优先，异常/不支持时整批回退精确 seekTo）
 * - 支持 reverseSpin 降序输入（先按时间升序解码再按原下标回填）
 * - 探测 WebP 编码并在 iOS Safari 等环境降级 JPEG，绝不输出 PNG 帧
 * - 主线程双画布乒乓流水线（并发上限 2），同一 mediaTime 复用同一份绘制与 Blob
 * - blend 分支采用两次 drawImage + globalAlpha 叠化，无整帧 getImageData
 */
export async function extractResampledFrames(
  videoBlob: Blob,
  fps: number,
  frameFloats: number[],
  opts: ExtractFramesOptions = {},
  onProgress?: (ratio: number, current: number, total: number) => void,
  signal?: AbortSignal
): Promise<{
  frames: Blob[];
  width: number;
  height: number;
  mimeType: string;
  preMatted: boolean;
}> {
  const extractPerfSpan = startPerfMeasure('mawari:frame-extract');
  const loaded = await loadVideoFromBlob(videoBlob, signal);
  const { video, url, width: vw, height: vh, duration, pts0 } = loaded;

  const targetW = opts.width ?? Math.min(540, vw);
  const targetH = opts.height ?? Math.max(64, Math.round((vh / vw) * targetW));
  const quality = opts.quality ?? 0.8;
  const blend = Boolean(opts.blend);
  const detectedMime = detectFrameEncodeFormat();
  const wantsCutout = Boolean(opts.cutout);
  const canBakeAlpha = wantsCutout && detectedMime === 'image/webp';
  const cutoutTolerance = opts.cutoutTolerance ?? 14;
  const cutoutFeather = opts.cutoutFeather ?? true;
  const totalTargets = frameFloats.length;

  if (totalTargets === 0) {
    releaseLoadedVideo(video, url);
    extractPerfSpan.finish({ frames: 0, format: detectedMime, bytes: 0 });
    return {
      frames: [],
      width: targetW,
      height: targetH,
      mimeType: detectedMime,
      preMatted: false,
    };
  }

  const maxIdx = Math.max(0, Math.round(duration * fps) - 1);
  const pipeline = new FrameEncodePipeline(
    targetW,
    targetH,
    detectedMime,
    quality,
    canBakeAlpha
  );
  let prevDecodeSlot: CanvasSlot | null = null;
  let currDecodeSlot: CanvasSlot | null = null;

  let frames: Blob[] = new Array<Blob>(totalTargets);
  let completedTargets = 0;
  let mode: 'pump' | 'seek' = 'pump';

  const recordEncoded = (blob: Blob, indices: number[]) => {
    for (let i = 0; i < indices.length; i++) {
      frames[indices[i]] = blob;
    }
    completedTargets += indices.length;
    if (!signal?.aborted) {
      onProgress?.(completedTargets / totalTargets, completedTargets, totalTargets);
    }
  };

  try {
    if (!blend) {
      // Non-blend fast path: only 2 ping-pong canvases total, direct video -> encode canvas
      const nearestIndices = new Array<number>(totalTargets);
      const pumpTargetTimes = new Array<number>(totalTargets);
      for (let k = 0; k < totalTargets; k++) {
        const ff = Math.max(0, Math.min(maxIdx, frameFloats[k]));
        const nearest = Math.min(maxIdx, Math.round(ff));
        nearestIndices[k] = nearest;
        pumpTargetTimes[k] = Math.min(duration - 0.001, nearest / fps);
      }

      const plan = buildDecodePlan(pumpTargetTimes);
      let stepsProcessed = 0;

      const pumpResult = await videoDecodeHooks.pumpFrames(
        video,
        plan,
        (hit, vid) => {
          stepsProcessed += hit.steps.length;
          const isFinalHit = stepsProcessed >= plan.length;
          const slot = pipeline.tryAcquireSlot();
          if (slot) {
            slot.ctx.drawImage(vid as CanvasImageSource, 0, 0, targetW, targetH);
            if (canBakeAlpha) {
              applyBorderCutoutToCanvas(slot.ctx, targetW, targetH, cutoutTolerance, cutoutFeather);
            }
            pipeline.submit(slot, hit.indices, recordEncoded);
            return;
          }
          // Rare backpressure: pause briefly until one of the 2 encode slots frees up
          return (async () => {
            vid.pause();
            const freeSlot = await pipeline.acquireSlot(signal);
            if (signal?.aborted) throw createAbortError();
            freeSlot.ctx.drawImage(vid as CanvasImageSource, 0, 0, targetW, targetH);
            if (canBakeAlpha) {
              applyBorderCutoutToCanvas(
                freeSlot.ctx,
                targetW,
                targetH,
                cutoutTolerance,
                cutoutFeather
              );
            }
            pipeline.submit(freeSlot, hit.indices, recordEncoded);
            if (!isFinalHit) {
              try {
                await vid.play();
              } catch {
                throw new VideoPumpFallbackError('play-rejected');
              }
            }
          })();
        },
        { fps, duration, signal }
      );

      if (pumpResult.ok && pumpResult.missing.length > 0) {
        // 播放中被跳过的少量帧：只对这些帧精确 seek 补齐，而不是整批退化为 120 次 seek
        const missingByFrame = new Map<number, number[]>();
        for (let i = 0; i < pumpResult.missing.length; i++) {
          const idx = pumpResult.missing[i];
          const nearest = nearestIndices[idx];
          const list = missingByFrame.get(nearest);
          if (list) list.push(idx);
          else missingByFrame.set(nearest, [idx]);
        }
        const frameOrder = Array.from(missingByFrame.keys()).sort((a, b) => a - b);
        for (let f = 0; f < frameOrder.length; f++) {
          if (signal?.aborted) throw createAbortError();
          const nearest = frameOrder[f];
          const seekTime = Math.min(
            duration - 0.001,
            (pumpResult.pts0 ?? pts0) + (nearest + 1.5) / fps
          );
          await videoDecodeHooks.seekTo(video, seekTime, signal);
          const slot = await pipeline.acquireSlot(signal);
          slot.ctx.drawImage(video as CanvasImageSource, 0, 0, targetW, targetH);
          if (canBakeAlpha) {
            applyBorderCutoutToCanvas(slot.ctx, targetW, targetH, cutoutTolerance, cutoutFeather);
          }
          pipeline.submit(slot, missingByFrame.get(nearest)!, recordEncoded);
        }
      }

      if (pumpResult.ok) {
        await pipeline.flush(totalTargets, () =>
          frames.reduce((s, b) => s + (b?.size || 0), 0)
        );
      }

      const allPopulated =
        pumpResult.ok &&
        completedTargets === totalTargets &&
        frames.every((b) => Boolean(b));

      if (!allPopulated) {
        mode = 'seek';
        await pipeline.drainAndReset();
        frames = new Array<Blob>(totalTargets);
        completedTargets = 0;

        for (let s = 0; s < plan.length; s++) {
          if (signal?.aborted) {
            throw createAbortError();
          }
          const step = plan[s];
          const nearest = nearestIndices[step.indices[0]];
          const seekTime = Math.min(duration - 0.001, pts0 + (nearest + 1.5) / fps);
          await videoDecodeHooks.seekTo(video, seekTime, signal);
          const slot = await pipeline.acquireSlot(signal);
          slot.ctx.drawImage(video as CanvasImageSource, 0, 0, targetW, targetH);
          if (canBakeAlpha) {
            applyBorderCutoutToCanvas(slot.ctx, targetW, targetH, cutoutTolerance, cutoutFeather);
          }
          pipeline.submit(slot, step.indices, recordEncoded);
        }
        await pipeline.flush(totalTargets, () =>
          frames.reduce((s, b) => s + (b?.size || 0), 0)
        );
      }
    } else {
      // Blend path: GPU drawImage + globalAlpha compositing (ZERO getImageData)
      prevDecodeSlot = makeCanvas(targetW, targetH, false);
      currDecodeSlot = makeCanvas(targetW, targetH, false);

      const neededFrameSet = new Set<number>();
      const framesNeededAsLo = new Set<number>();
      const singleOutputsByFrame = new Map<number, number[]>();
      const blendGroupsByHi = new Map<number, Map<string, BlendOutputGroup>>();

      for (let k = 0; k < totalTargets; k++) {
        const ff = Math.max(0, Math.min(maxIdx, frameFloats[k]));
        const lo = Math.floor(ff);
        const hi = Math.min(maxIdx, lo + 1);
        const alpha = ff - lo;

        if (alpha < 1e-4 || lo === hi) {
          const nearest = Math.min(maxIdx, Math.round(ff));
          neededFrameSet.add(nearest);
          let list = singleOutputsByFrame.get(nearest);
          if (!list) {
            list = [];
            singleOutputsByFrame.set(nearest, list);
          }
          list.push(k);
        } else {
          neededFrameSet.add(lo);
          neededFrameSet.add(hi);
          framesNeededAsLo.add(lo);
          let byKey = blendGroupsByHi.get(hi);
          if (!byKey) {
            byKey = new Map<string, BlendOutputGroup>();
            blendGroupsByHi.set(hi, byKey);
          }
          const key = `${lo}:${alpha.toFixed(4)}`;
          let group = byKey.get(key);
          if (!group) {
            group = { lo, alpha, outputIndices: [] };
            byKey.set(key, group);
          }
          group.outputIndices.push(k);
        }
      }

      const uniqueFrameIndices = Array.from(neededFrameSet).sort((a, b) => a - b);
      const uniqueTimes = uniqueFrameIndices.map((f) =>
        Math.min(duration - 0.001, f / fps)
      );
      const plan = buildDecodePlan(uniqueTimes);

      let prevFrameIdx = -1;

      const processBlendHitSyncOrAsync = (
        vid: PumpableVideoElement | HTMLVideoElement,
        matchedUniquePositions: number[],
        isFinalHit: boolean,
        allowVideoPause: boolean
      ): void | Promise<void> => {
        // Draw video ONCE for this mediaTime into currDecodeSlot
        currDecodeSlot!.ctx.globalAlpha = 1;
        currDecodeSlot!.ctx.drawImage(vid as CanvasImageSource, 0, 0, targetW, targetH);

        interface EncodeWorkItem {
          mode: 'single' | 'blend';
          alpha: number;
          usePrev: boolean;
          outputIndices: number[];
        }

        const workItems: EncodeWorkItem[] = [];
        let nextPrevFrameIdx = prevFrameIdx;
        let shouldSwapAfter = false;

        for (let m = 0; m < matchedUniquePositions.length; m++) {
          const frameIdx = uniqueFrameIndices[matchedUniquePositions[m]];

          const singleOutputs = singleOutputsByFrame.get(frameIdx);
          if (singleOutputs && singleOutputs.length > 0) {
            workItems.push({
              mode: 'single',
              alpha: 1,
              usePrev: false,
              outputIndices: singleOutputs,
            });
          }

          const blendMap = blendGroupsByHi.get(frameIdx);
          if (blendMap) {
            for (const group of blendMap.values()) {
              workItems.push({
                mode: 'blend',
                alpha: group.alpha,
                usePrev: prevFrameIdx === group.lo,
                outputIndices: group.outputIndices,
              });
            }
          }

          if (framesNeededAsLo.has(frameIdx)) {
            nextPrevFrameIdx = frameIdx;
            shouldSwapAfter = true;
          }
        }

        const drawWorkItemToSlot = (item: EncodeWorkItem, encSlot: CanvasSlot) => {
          encSlot.ctx.globalAlpha = 1;
          if (item.mode === 'blend' && item.usePrev) {
            encSlot.ctx.drawImage(prevDecodeSlot!.canvas, 0, 0, targetW, targetH);
            encSlot.ctx.globalAlpha = item.alpha;
            encSlot.ctx.drawImage(currDecodeSlot!.canvas, 0, 0, targetW, targetH);
            encSlot.ctx.globalAlpha = 1;
          } else {
            encSlot.ctx.drawImage(currDecodeSlot!.canvas, 0, 0, targetW, targetH);
          }
          if (canBakeAlpha) {
            applyBorderCutoutToCanvas(
              encSlot.ctx,
              targetW,
              targetH,
              cutoutTolerance,
              cutoutFeather
            );
          }
        };

        const finalizeDecodeSlots = () => {
          prevFrameIdx = nextPrevFrameIdx;
          if (shouldSwapAfter) {
            const tmpSlot = prevDecodeSlot;
            prevDecodeSlot = currDecodeSlot;
            currDecodeSlot = tmpSlot;
          }
        };

        // Try submitting all work items synchronously if encode slots are available
        let idx = 0;
        while (idx < workItems.length) {
          const encSlot = pipeline.tryAcquireSlot();
          if (!encSlot) break;
          drawWorkItemToSlot(workItems[idx], encSlot);
          pipeline.submit(encSlot, workItems[idx].outputIndices, recordEncoded);
          idx++;
        }

        if (idx >= workItems.length) {
          finalizeDecodeSlots();
          return;
        }

        // Backpressure path: finish remaining work items as slots become free
        return (async () => {
          if (allowVideoPause) {
            vid.pause();
          }
          while (idx < workItems.length) {
            const encSlot = await pipeline.acquireSlot(signal);
            if (signal?.aborted) throw createAbortError();
            drawWorkItemToSlot(workItems[idx], encSlot);
            pipeline.submit(encSlot, workItems[idx].outputIndices, recordEncoded);
            idx++;
          }
          finalizeDecodeSlots();
          if (allowVideoPause && !isFinalHit) {
            try {
              await vid.play();
            } catch {
              throw new VideoPumpFallbackError('play-rejected');
            }
          }
        })();
      };

      let stepsProcessed = 0;
      const pumpResult = await videoDecodeHooks.pumpFrames(
        video,
        plan,
        (hit, vid) => {
          stepsProcessed += hit.steps.length;
          return processBlendHitSyncOrAsync(
            vid,
            hit.indices,
            stepsProcessed >= plan.length,
            true
          );
        },
        { fps, duration, signal }
      );

      if (pumpResult.ok) {
        await pipeline.flush(totalTargets, () =>
          frames.reduce((s, b) => s + (b?.size || 0), 0)
        );
      }

      const allPopulated =
        pumpResult.ok &&
        completedTargets === totalTargets &&
        frames.every((b) => Boolean(b));

      if (!allPopulated) {
        mode = 'seek';
        await pipeline.drainAndReset();
        frames = new Array<Blob>(totalTargets);
        completedTargets = 0;
        prevFrameIdx = -1;

        for (let u = 0; u < uniqueFrameIndices.length; u++) {
          if (signal?.aborted) {
            throw createAbortError();
          }
          const frameIdx = uniqueFrameIndices[u];
          const seekTime = Math.min(duration - 0.001, pts0 + (frameIdx + 1.5) / fps);
          await videoDecodeHooks.seekTo(video, seekTime, signal);
          const maybeAsync = processBlendHitSyncOrAsync(
            video,
            [u],
            u === uniqueFrameIndices.length - 1,
            false
          );
          if (maybeAsync) {
            await maybeAsync;
          }
        }
        await pipeline.flush(totalTargets, () =>
          frames.reduce((s, b) => s + (b?.size || 0), 0)
        );
      }
    }
  } finally {
    await pipeline.dispose();
    releaseCanvas(prevDecodeSlot?.canvas);
    releaseCanvas(currDecodeSlot?.canvas);
    releaseLoadedVideo(video, url);
  }

  const mimeType = frames[0]?.type || pipeline.getMime();
  const preMatted = canBakeAlpha && mimeType === 'image/webp';
  const totalBytes = frames.reduce((sum, b) => sum + (b?.size || 0), 0);
  extractPerfSpan.finish({
    frames: frames.length,
    format: mimeType,
    bytes: totalBytes,
    extra: { mode, blend, preMatted },
  });

  return { frames, width: targetW, height: targetH, mimeType, preMatted };
}