import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  analyzeVideoMotion,
  canvasToFrameBlob,
  detectFrameEncodeFormat,
  extractResampledFrames,
  loadVideoFromBlob,
  mapFrameEncodeQuality,
  normalizeVideoBlob,
  videoDecodeHooks,
  waitForPageVisible,
} from '../frameExtractor';
import { orderTurntableFrames } from '../motionAnalyzer';
import { isPerfLoggingEnabled, startPerfMeasure } from '../perfMetrics';

interface MockCanvasRecord {
  width: number;
  height: number;
  getContextCalls: Array<[string, any]>;
  drawImageSpy: ReturnType<typeof vi.fn>;
  getImageDataSpy: ReturnType<typeof vi.fn>;
  alphaHistory: number[];
  toDataURLSpy: ReturnType<typeof vi.fn>;
  toBlobSpy: ReturnType<typeof vi.fn>;
}

interface MockDomEnv {
  canvases: MockCanvasRecord[];
  videos: any[];
  appendedContainers: any[];
  removedContainers: any[];
  maxInFlightToBlob: () => number;
  getCurrentInFlight: () => number;
}

function setupMockBrowserDom(opts?: {
  webpDataUrlSupported?: boolean;
  webpToBlobReturnsPng?: boolean;
  jpegToBlobReturnsPng?: boolean;
  jpegToBlobReturnsNull?: boolean;
  toBlobDelayMs?: number;
  videoDuration?: number;
  videoWidth?: number;
  videoHeight?: number;
  hasRvfc?: boolean;
  playReject?: boolean;
  playHangs?: boolean;
  playResolvesLoadedData?: boolean;
  seekEmitsLoadedData?: boolean;
  autoSeeked?: boolean;
  autoEmitRvfcFps?: number;
  loadEvent?: 'loadeddata' | 'loadedmetadata-only' | 'never';
}): MockDomEnv {
  const canvases: MockCanvasRecord[] = [];
  const videos: any[] = [];
  const appendedContainers: any[] = [];
  const removedContainers: any[] = [];
  let inFlightToBlob = 0;
  let maxInFlightToBlob = 0;
  let blobSeq = 0;

  const createMockCanvas = () => {
    const getContextCalls: Array<[string, any]> = [];
    const alphaHistory: number[] = [];
    let currentGlobalAlpha = 1;

    const drawImageSpy = vi.fn((source: any) => {
      alphaHistory.push(currentGlobalAlpha);
      // Tag canvas with last drawn video frame timestamp so tests can trace backfilling
      if (source && typeof source.__frameTag === 'number') {
        canvasObj.__lastTag = source.__frameTag;
      }
    });

    const getImageDataSpy = vi.fn((_x: number, _y: number, w: number, h: number) => {
      const data = new Uint8ClampedArray(w * h * 4);
      const tag = canvasObj.__lastTag ?? 0;
      const val = Math.min(255, Math.max(0, Math.round(tag * 10) % 255));
      for (let i = 0; i < data.length; i += 4) {
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
      return { data, width: w, height: h };
    });

    const ctx = {
      get globalAlpha() {
        return currentGlobalAlpha;
      },
      set globalAlpha(v: number) {
        currentGlobalAlpha = v;
      },
      drawImage: drawImageSpy,
      getImageData: getImageDataSpy,
      putImageData: vi.fn(),
      fillStyle: '',
      fillRect: vi.fn(),
    };

    const toDataURLSpy = vi.fn((mime?: string) => {
      if (mime === 'image/webp') {
        return opts?.webpDataUrlSupported
          ? 'data:image/webp;base64,UklGRh4AAABXRUJQ'
          : 'data:image/png;base64,iVBORw0KGgo=';
      }
      return 'data:image/jpeg;base64,/9j/4AAQSkZJRg==';
    });

    const toBlobSpy = vi.fn((cb: (b: Blob | null) => void, mime?: string, quality?: number) => {
      inFlightToBlob++;
      if (inFlightToBlob > maxInFlightToBlob) {
        maxInFlightToBlob = inFlightToBlob;
      }
      const tag = canvasObj.__lastTag ?? 0;
      const id = ++blobSeq;
      const complete = () => {
        inFlightToBlob--;
        if (mime === 'image/webp' && opts?.webpToBlobReturnsPng) {
          cb(new Blob([`png-fallback:${tag}:${id}`], { type: 'image/png' }));
          return;
        }
        if (mime === 'image/jpeg' && opts?.jpegToBlobReturnsNull) {
          cb(null);
          return;
        }
        if (mime === 'image/jpeg' && opts?.jpegToBlobReturnsPng) {
          cb(new Blob([`bad-png:${tag}:${id}`], { type: 'image/png' }));
          return;
        }
        const resolvedMime = mime === 'image/webp' ? 'image/webp' : 'image/jpeg';
        cb(new Blob([`frame:${tag}:q=${quality}:id=${id}`], { type: resolvedMime }));
      };
      if (opts?.toBlobDelayMs && opts.toBlobDelayMs > 0) {
        setTimeout(complete, opts.toBlobDelayMs);
      } else {
        queueMicrotask(complete);
      }
    });

    const record: MockCanvasRecord = {
      width: 0,
      height: 0,
      getContextCalls,
      drawImageSpy,
      getImageDataSpy,
      alphaHistory,
      toDataURLSpy,
      toBlobSpy,
    };

    const canvasObj: any = {
      __lastTag: 0,
      get width() {
        return record.width;
      },
      set width(v: number) {
        record.width = v;
      },
      get height() {
        return record.height;
      },
      set height(v: number) {
        record.height = v;
      },
      getContext(type: string, ctxOpts?: any) {
        getContextCalls.push([type, ctxOpts]);
        return ctx;
      },
      toDataURL: toDataURLSpy,
      toBlob: toBlobSpy,
    };

    canvases.push(record);
    return canvasObj;
  };

  const createMockVideo = () => {
    const listeners = new Map<string, Set<(...args: any[]) => void>>();
    const attrs = new Map<string, string>();
    let currentTimeVal = 0;
    let srcVal = '';
    let rvfcHandle = 1;
    let rvfcCallbacks = new Map<number, (now: number, meta: { mediaTime: number }) => void>();
    let paused = true;

    const emit = (type: string) => {
      const set = listeners.get(type);
      if (!set) return;
      for (const fn of Array.from(set)) {
        fn({ type });
      }
    };

    const duration = opts?.videoDuration ?? 0.5;
    const autoFps = opts?.autoEmitRvfcFps ?? 24;

    const videoObj: any = {
      __frameTag: 0,
      muted: false,
      defaultMuted: false,
      playsInline: false,
      preload: '',
      playbackRate: 1,
      readyState: 0,
      duration,
      videoWidth: opts?.videoWidth ?? 720,
      videoHeight: opts?.videoHeight ?? 1280,
      attrs,
      get paused() {
        return paused;
      },
      get currentTime() {
        return currentTimeVal;
      },
      set currentTime(val: number) {
        currentTimeVal = val;
        videoObj.__frameTag = Math.round(val * autoFps - 0.5);
        if (opts?.autoSeeked === false) return;
        queueMicrotask(() => {
          if (opts?.seekEmitsLoadedData && videoObj.readyState < 2) {
            videoObj.readyState = 2;
            emit('loadeddata');
          }
          emit('seeked');
        });
      },
      get src() {
        return srcVal;
      },
      set src(val: string) {
        srcVal = val;
        const loadEvent = opts?.loadEvent ?? 'loadeddata';
        if (loadEvent === 'loadeddata') {
          queueMicrotask(() => {
            videoObj.readyState = 2;
            emit('loadeddata');
          });
        } else if (loadEvent === 'loadedmetadata-only') {
          queueMicrotask(() => {
            videoObj.readyState = 1;
            emit('loadedmetadata');
          });
        }
      },
      setAttribute: vi.fn((k: string, v: string) => attrs.set(k, v)),
      removeAttribute: vi.fn((k: string) => {
        attrs.delete(k);
        if (k === 'src') srcVal = '';
      }),
      load: vi.fn(),
      pause: vi.fn(() => {
        paused = true;
      }),
      play: vi.fn(() => {
        if (opts?.playReject) {
          return Promise.reject(new DOMException('Low power mode', 'NotAllowedError'));
        }
        if (opts?.playHangs) {
          return new Promise<void>(() => {});
        }
        paused = false;
        if (opts?.playResolvesLoadedData && videoObj.readyState < 2) {
          queueMicrotask(() => {
            videoObj.readyState = 2;
            emit('loadeddata');
          });
        }
        // Drive mock rVFC frames sequentially across the whole video duration
        const totalFrames = Math.max(1, Math.round(duration * autoFps));
        let f = 0;
        const pumpTick = () => {
          if (paused || f >= totalFrames) {
            if (!paused && f >= totalFrames) {
              emit('ended');
            }
            return;
          }
          const mediaTime = f / autoFps;
          currentTimeVal = mediaTime;
          videoObj.__frameTag = f;
          f++;
          const cbs = Array.from(rvfcCallbacks.values());
          rvfcCallbacks.clear();
          for (const cb of cbs) {
            cb(performance.now(), { mediaTime });
          }
          if (!paused && rvfcCallbacks.size > 0) {
            setTimeout(pumpTick, 1);
          }
        };
        setTimeout(pumpTick, 1);
        return Promise.resolve();
      }),
      addEventListener(type: string, fn: (...args: any[]) => void, opt?: boolean | AddEventListenerOptions) {
        let set = listeners.get(type);
        if (!set) {
          set = new Set();
          listeners.set(type, set);
        }
        if (typeof opt === 'object' && opt?.once) {
          const w = (...args: any[]) => {
            set?.delete(w);
            fn(...args);
          };
          (w as any).__orig = fn;
          set.add(w);
        } else {
          set.add(fn);
        }
      },
      removeEventListener(type: string, fn: (...args: any[]) => void) {
        const set = listeners.get(type);
        if (!set) return;
        for (const item of Array.from(set)) {
          if (item === fn || (item as any).__orig === fn) {
            set.delete(item);
          }
        }
      },
      emit,
    };

    if (opts?.hasRvfc !== false) {
      videoObj.requestVideoFrameCallback = vi.fn(
        (cb: (now: number, meta: { mediaTime: number }) => void) => {
          const h = rvfcHandle++;
          rvfcCallbacks.set(h, cb);
          return h;
        }
      );
      videoObj.cancelVideoFrameCallback = vi.fn((h: number) => {
        rvfcCallbacks.delete(h);
      });
    }

    videos.push(videoObj);
    return videoObj;
  };

  const body: any = {
    appendChild: vi.fn((node: any) => {
      node.parentNode = body;
      appendedContainers.push(node);
      return node;
    }),
    removeChild: vi.fn((node: any) => {
      node.parentNode = null;
      removedContainers.push(node);
      return node;
    }),
  };

  const mockDocument: any = {
    body,
    createElement: vi.fn((tag: string) => {
      if (tag === 'canvas') return createMockCanvas();
      if (tag === 'video') return createMockVideo();
      return {
        tagName: tag.toUpperCase(),
        style: {},
        children: [] as any[],
        parentNode: null,
        setAttribute: vi.fn(),
        appendChild(child: any) {
          this.children.push(child);
          return child;
        },
      };
    }),
  };

  vi.stubGlobal('document', mockDocument);
  vi.spyOn(URL, 'createObjectURL').mockImplementation(() => 'blob:mock-video-url');
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});

  return {
    canvases,
    videos,
    appendedContainers,
    removedContainers,
    maxInFlightToBlob: () => maxInFlightToBlob,
    getCurrentInFlight: () => inFlightToBlob,
  };
}

describe('frameExtractor encoding format detection & never-PNG guarantee', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('detectFrameEncodeFormat falls back to image/jpeg when canvas returns PNG for webp', () => {
    setupMockBrowserDom({ webpDataUrlSupported: false });
    expect(detectFrameEncodeFormat()).toBe('image/jpeg');
  });

  it('detectFrameEncodeFormat returns image/webp when canvas supports webp', () => {
    setupMockBrowserDom({ webpDataUrlSupported: true });
    expect(detectFrameEncodeFormat()).toBe('image/webp');
  });

  it('maps JPEG quality as quality + 0.02 capped at 0.92', () => {
    expect(mapFrameEncodeQuality('image/jpeg', 0.8)).toBeCloseTo(0.82, 5);
    expect(mapFrameEncodeQuality('image/jpeg', 0.91)).toBeCloseTo(0.92, 5);
    expect(mapFrameEncodeQuality('image/webp', 0.8)).toBeCloseTo(0.8, 5);
  });

  it('canvasToFrameBlob degrades to JPEG if webp toBlob silently returns PNG, and throws if JPEG also fails', async () => {
    setupMockBrowserDom({ webpDataUrlSupported: true, webpToBlobReturnsPng: true });
    const canvas = document.createElement('canvas');
    const blob = await canvasToFrameBlob(canvas, 'image/webp', 0.8);
    expect(blob.type).toBe('image/jpeg');
    expect(blob.type).not.toContain('png');

    setupMockBrowserDom({ webpDataUrlSupported: false, jpegToBlobReturnsPng: true });
    const badCanvas = document.createElement('canvas');
    await expect(canvasToFrameBlob(badCanvas, 'image/jpeg', 0.8)).rejects.toThrow(/JPEG/);

    setupMockBrowserDom({ webpDataUrlSupported: false, jpegToBlobReturnsNull: true });
    const nullCanvas = document.createElement('canvas');
    await expect(canvasToFrameBlob(nullCanvas, 'image/jpeg', 0.8)).rejects.toThrow(/JPEG/);
  });
});

describe('loadVideoFromBlob', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('nudges muted play after loadedmetadata on iOS Safari and uses non-zero opacity container', async () => {
    const env = setupMockBrowserDom({
      loadEvent: 'loadedmetadata-only',
      playResolvesLoadedData: true,
      videoDuration: 2,
    });

    const loaded = await loadVideoFromBlob(new Blob(['mp4']), undefined, {
      nudgeDelayMs: 20,
      seekFallbackMs: 200,
      timeoutMs: 1000,
    });

    const video = env.videos[0];
    expect(loaded.duration).toBe(2);
    expect(loaded.width).toBe(720);
    expect(loaded.height).toBe(1280);
    expect(video.muted).toBe(true);
    expect(video.playsInline).toBe(true);
    expect(video.attrs.get('playsinline')).toBe('');
    expect(video.attrs.get('webkit-playsinline')).toBe('');
    expect(video.load).toHaveBeenCalledTimes(1);
    expect(video.play).toHaveBeenCalled();
    expect(video.pause).toHaveBeenCalled();
    expect(env.appendedContainers).toHaveLength(1);
    expect(env.appendedContainers[0].style.position).toBe('fixed');
    expect(env.appendedContainers[0].style.opacity).toBe('0.001');
    expect(env.appendedContainers[0].style.pointerEvents).toBe('none');
    expect(env.appendedContainers[0].style.width).toBe('1px');
    expect(env.appendedContainers[0].style.height).toBe('1px');
  });

  it('falls back to seek nudge when muted play rejects (iOS Low Power Mode)', async () => {
    const env = setupMockBrowserDom({
      loadEvent: 'loadedmetadata-only',
      playReject: true,
      seekEmitsLoadedData: true,
      videoDuration: 2,
    });

    const loaded = await loadVideoFromBlob(new Blob(['mp4']), undefined, {
      nudgeDelayMs: 20,
      seekFallbackMs: 200,
      timeoutMs: 1000,
    });

    const video = env.videos[0];
    expect(loaded.duration).toBe(2);
    expect(video.play).toHaveBeenCalled();
    expect(video.currentTime).toBeGreaterThanOrEqual(0);
    expect(video.readyState).toBeGreaterThanOrEqual(2);
  });

  it('falls back to seek nudge when muted play hangs without resolving', async () => {
    const env = setupMockBrowserDom({
      loadEvent: 'loadedmetadata-only',
      playHangs: true,
      seekEmitsLoadedData: false,
      videoDuration: 2,
    });

    const loaded = await loadVideoFromBlob(new Blob(['mp4']), undefined, {
      nudgeDelayMs: 15,
      seekFallbackMs: 40,
      timeoutMs: 1000,
    });

    const video = env.videos[0];
    expect(loaded.duration).toBe(2);
    expect(video.play).toHaveBeenCalled();
    expect(video.currentTime).toBeCloseTo(0.001, 5);
  });

  it('releases video, removes container, and revokes URL when aborted during load', async () => {
    const env = setupMockBrowserDom({ loadEvent: 'never', videoDuration: 2 });
    const ac = new AbortController();

    const loadPromise = loadVideoFromBlob(new Blob(['mp4']), ac.signal, {
      timeoutMs: 2000,
      zeroStateNudgeMs: 500,
    });
    await new Promise((r) => setTimeout(r, 15));

    const video = env.videos[0];
    const initLoadCalls = video.load.mock.calls.length;
    expect(initLoadCalls).toBe(1);

    ac.abort();
    await expect(loadPromise).rejects.toMatchObject({ name: 'AbortError' });
    expect(video.pause).toHaveBeenCalled();
    expect(video.removeAttribute).toHaveBeenCalledWith('src');
    expect(video.load.mock.calls.length).toBeGreaterThan(initLoadCalls);
    expect(env.removedContainers).toHaveLength(1);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock-video-url');
  });

  it('logs diagnostic warning and throws timeout error on genuine stall', async () => {
    setupMockBrowserDom({ loadEvent: 'never', videoDuration: 2 });
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    await expect(
      loadVideoFromBlob(new Blob(['mp4'], { type: 'video/mp4' }), undefined, {
        nudgeDelayMs: 10,
        seekFallbackMs: 20,
        zeroStateNudgeMs: 20,
        timeoutMs: 80,
      })
    ).rejects.toThrow('视频首帧加载超时，请重试或更换视频文件。');

    expect(warnSpy).toHaveBeenCalledWith(
      '[mawari] loadVideoFromBlob timeout',
      expect.objectContaining({
        readyState: 0,
        blobType: 'video/mp4',
      })
    );
  });

  it('throws unsupported-codec message when metadata has zero video dimensions', async () => {
    setupMockBrowserDom({
      loadEvent: 'loadedmetadata-only',
      videoWidth: 0,
      videoHeight: 0,
      playReject: true,
      autoSeeked: false,
      videoDuration: 2,
    });
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    await expect(
      loadVideoFromBlob(new Blob(['hevc'], { type: 'video/mp4' }), undefined, {
        nudgeDelayMs: 10,
        seekFallbackMs: 20,
        timeoutMs: 80,
      })
    ).rejects.toThrow('视频编码可能不受当前浏览器支持（无有效画面轨），请更换为标准 H.264 MP4 视频。');

    expect(warnSpy).toHaveBeenCalled();
  });
});

describe('extractResampledFrames', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('uses single-pass pump, degrades to JPEG on iOS, handles reverseSpin + duplicates, bounds concurrency <= 2, and releases canvases/video', async () => {
    const env = setupMockBrowserDom({
      webpDataUrlSupported: false, // simulates iOS Safari
      toBlobDelayMs: 5,
      videoDuration: 0.5, // 12 frames at 24fps
      hasRvfc: true,
    });
    const seekSpy = vi.spyOn(videoDecodeHooks, 'seekTo');

    // reverseSpin order + duplicate frame 3
    const raw = [0, 3, 3, 6, 9];
    const reversed = orderTurntableFrames(raw, true); // [0, 9, 6, 3, 3]

    const res = await extractResampledFrames(
      new Blob(['mp4']),
      24,
      reversed,
      { width: 540, quality: 0.8, blend: false }
    );

    // Must NOT fall back to seekTo
    expect(seekSpy).not.toHaveBeenCalled();

    // Never outputs PNG; uses JPEG on iOS Safari
    expect(res.mimeType).toBe('image/jpeg');
    expect(res.frames).toHaveLength(5);
    for (const b of res.frames) {
      expect(b.type).toBe('image/jpeg');
      expect(b.type).not.toContain('png');
    }

    // Duplicate target (frame 3 at indices 3 & 4) reuses the exact same Blob instance
    expect(res.frames[3]).toBe(res.frames[4]);

    // Backfilled into original reverseSpin order [0, 9, 6, 3, 3]
    const texts = await Promise.all(res.frames.map((b) => b.text()));
    expect(texts[0]).toContain('frame:0:');
    expect(texts[1]).toContain('frame:9:');
    expect(texts[2]).toContain('frame:6:');
    expect(texts[3]).toContain('frame:3:');
    expect(texts[4]).toContain('frame:3:');
    // JPEG quality mapped 0.8 -> 0.82
    expect(texts[0]).toContain('q=0.82');

    // Concurrency strictly <= 2
    expect(env.maxInFlightToBlob()).toBeLessThanOrEqual(2);

    // Non-blend canvases NEVER pass willReadFrequently: true and are zeroed at end
    const workCanvases = env.canvases.filter((c) => c.getContextCalls.length > 0);
    expect(workCanvases).toHaveLength(2);
    for (const c of workCanvases) {
      expect(c.getContextCalls[0][1]).toBeUndefined();
      expect(c.width).toBe(0);
      expect(c.height).toBe(0);
    }

    // Video fully released and hidden container removed
    const video = env.videos[0];
    expect(video.pause).toHaveBeenCalled();
    expect(video.removeAttribute).toHaveBeenCalledWith('src');
    expect(video.load).toHaveBeenCalled();
    expect(env.removedContainers).toHaveLength(1);
  });

  it('falls back to seekTo path when requestVideoFrameCallback is unavailable', async () => {
    setupMockBrowserDom({
      webpDataUrlSupported: false,
      videoDuration: 0.5,
      hasRvfc: false,
    });
    const seekSpy = vi.spyOn(videoDecodeHooks, 'seekTo');

    const res = await extractResampledFrames(new Blob(['mp4']), 24, [0, 4, 8], {
      width: 540,
      quality: 0.8,
    });

    expect(seekSpy).toHaveBeenCalledTimes(3);
    expect(res.frames).toHaveLength(3);
    expect(res.mimeType).toBe('image/jpeg');

    // 帧号 → seek 时间：必须 pts0 + (k + 1.5) / fps（实测 Chrome：+0.5 会落在第 k-1 帧）
    const seekTimes = seekSpy.mock.calls.map((c) => Math.round((c[1] as number) * 1e4) / 1e4);
    expect(seekTimes).toEqual([0.0625, 0.2292, 0.3958]);
  });

  it('falls back to seekTo path when video.play() rejects (Low Power Mode / no gesture)', async () => {
    setupMockBrowserDom({
      webpDataUrlSupported: true,
      videoDuration: 0.5,
      hasRvfc: true,
      playReject: true,
    });
    const seekSpy = vi.spyOn(videoDecodeHooks, 'seekTo');

    const res = await extractResampledFrames(new Blob(['mp4']), 24, [0, 2, 5], {
      width: 540,
      quality: 0.8,
    });

    expect(seekSpy).toHaveBeenCalledTimes(3);
    expect(res.frames).toHaveLength(3);
    expect(res.mimeType).toBe('image/webp');
  });

  it('blend path NEVER calls getImageData and uses drawImage + globalAlpha instead', async () => {
    const env = setupMockBrowserDom({
      webpDataUrlSupported: false,
      videoDuration: 0.5,
      hasRvfc: true,
    });
    const seekSpy = vi.spyOn(videoDecodeHooks, 'seekTo');

    const res = await extractResampledFrames(
      new Blob(['mp4']),
      24,
      [0, 1.3, 1.7, 3.5],
      { width: 540, quality: 0.8, blend: true }
    );

    expect(seekSpy).not.toHaveBeenCalled();
    expect(res.frames).toHaveLength(4);
    expect(res.mimeType).toBe('image/jpeg');

    // Assert NO canvas in the entire extraction called getImageData
    for (const c of env.canvases) {
      expect(c.getImageDataSpy).not.toHaveBeenCalled();
      expect(c.width).toBe(0);
      expect(c.height).toBe(0);
    }

    // Verify fractional globalAlpha was used for blending
    const allAlphas = env.canvases.flatMap((c) => c.alphaHistory);
    expect(allAlphas.some((a) => Math.abs(a - 0.3) < 1e-4)).toBe(true);
    expect(allAlphas.some((a) => Math.abs(a - 0.7) < 1e-4)).toBe(true);
    expect(allAlphas.some((a) => Math.abs(a - 0.5) < 1e-4)).toBe(true);
  });

  it('blend path in seekTo fallback also NEVER calls getImageData', async () => {
    const env = setupMockBrowserDom({
      webpDataUrlSupported: false,
      videoDuration: 0.5,
      hasRvfc: false,
    });
    const seekSpy = vi.spyOn(videoDecodeHooks, 'seekTo');

    const res = await extractResampledFrames(new Blob(['mp4']), 24, [0, 1.4, 2.0], {
      width: 540,
      quality: 0.8,
      blend: true,
    });

    expect(seekSpy).toHaveBeenCalled();
    expect(res.frames).toHaveLength(3);
    for (const c of env.canvases) {
      expect(c.getImageDataSpy).not.toHaveBeenCalled();
    }
  });
});

describe('analyzeVideoMotion', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('uses pump path, sets willReadFrequently only on grayscale canvas, and cleans up resources', async () => {
    const env = setupMockBrowserDom({
      webpDataUrlSupported: false,
      videoDuration: 0.5, // 12 frames at 24fps
      hasRvfc: true,
    });
    const seekSpy = vi.spyOn(videoDecodeHooks, 'seekTo');

    const res = await analyzeVideoMotion(new Blob(['mp4']), 24);

    expect(seekSpy).not.toHaveBeenCalled();
    expect(res.stats.frameCount).toBe(12);
    expect(res.stats.diffPrev).toHaveLength(11);
    expect(res.stats.diffTo0).toHaveLength(12);
    expect(res.previewSnapshots.length).toBeGreaterThanOrEqual(5);

    const ctxCanvases = env.canvases.filter((c) => c.getContextCalls.length > 0);
    // Grayscale thumb canvas passes willReadFrequently: true; preview snapshot canvas does NOT
    expect(ctxCanvases[0].getContextCalls[0][1]).toEqual({ willReadFrequently: true });
    expect(ctxCanvases[1].getContextCalls[0][1]).toBeUndefined();

    // All canvases zeroed & video released
    for (const c of ctxCanvases) {
      expect(c.width).toBe(0);
      expect(c.height).toBe(0);
    }
    expect(env.videos[0].pause).toHaveBeenCalled();
    expect(env.videos[0].removeAttribute).toHaveBeenCalledWith('src');
    expect(env.videos[0].load).toHaveBeenCalled();
  });

  it('falls back to seekTo when play() rejects during analyzeVideoMotion', async () => {
    setupMockBrowserDom({
      webpDataUrlSupported: false,
      videoDuration: 0.5,
      hasRvfc: true,
      playReject: true,
    });
    const seekSpy = vi.spyOn(videoDecodeHooks, 'seekTo');

    const res = await analyzeVideoMotion(new Blob(['mp4']), 24);

    expect(seekSpy).toHaveBeenCalledTimes(12);
    expect(res.stats.frameCount).toBe(12);
  });
});

describe('extractResampledFrames pre-baked cutout', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('bakes border-connected alpha onto WebP frames when cutout=true on WebP-capable browsers', async () => {
    const env = setupMockBrowserDom({
      webpDataUrlSupported: true,
      videoDuration: 0.5,
      hasRvfc: true,
    });

    const res = await extractResampledFrames(new Blob(['mp4']), 24, [0, 3], {
      width: 64,
      height: 64,
      quality: 0.8,
      cutout: true,
      cutoutTolerance: 14,
    });

    expect(res.mimeType).toBe('image/webp');
    expect(res.preMatted).toBe(true);
    const encodeCanvases = env.canvases.filter((c) => c.toBlobSpy.mock.calls.length > 0);
    expect(encodeCanvases.length).toBeGreaterThanOrEqual(1);
    const totalGetImageData = env.canvases.reduce(
      (sum, c) => sum + c.getImageDataSpy.mock.calls.length,
      0
    );
    expect(totalGetImageData).toBe(2);
    expect(
      encodeCanvases.every((c) =>
        c.getContextCalls.some(([, ctxOpts]) => ctxOpts?.willReadFrequently === true)
      )
    ).toBe(true);
  });

  it('skips alpha baking and keeps preMatted=false on iOS Safari JPEG fallback', async () => {
    const env = setupMockBrowserDom({
      webpDataUrlSupported: false,
      videoDuration: 0.5,
      hasRvfc: true,
    });

    const res = await extractResampledFrames(new Blob(['mp4']), 24, [0, 3], {
      width: 64,
      height: 64,
      quality: 0.8,
      cutout: true,
      cutoutTolerance: 14,
    });

    expect(res.mimeType).toBe('image/jpeg');
    expect(res.preMatted).toBe(false);
    const totalGetImageData = env.canvases.reduce(
      (sum, c) => sum + c.getImageDataSpy.mock.calls.length,
      0
    );
    expect(totalGetImageData).toBe(0);
    const encodeCanvases = env.canvases.filter((c) => c.toBlobSpy.mock.calls.length > 0);
    expect(
      encodeCanvases.every((c) =>
        c.getContextCalls.every(([, ctxOpts]) => !ctxOpts?.willReadFrequently)
      )
    ).toBe(true);
  });
});

describe('perfMetrics', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('records performance marks/measures and logs console.info only when perf=1', () => {
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
    const markSpy = vi.spyOn(performance, 'mark');
    const measureSpy = vi.spyOn(performance, 'measure');

    vi.stubGlobal('location', { search: '' });
    expect(isPerfLoggingEnabled()).toBe(false);
    const s1 = startPerfMeasure('mawari:frame-extract');
    s1.finish({ frames: 120, format: 'image/jpeg', bytes: 4_500_000 });
    expect(markSpy).toHaveBeenCalled();
    expect(measureSpy).toHaveBeenCalledWith(
      'mawari:frame-extract',
      expect.stringContaining('mawari:frame-extract:start:'),
      expect.stringContaining('mawari:frame-extract:end:')
    );
    expect(infoSpy).not.toHaveBeenCalled();

    vi.stubGlobal('location', { search: '?foo=bar&perf=1' });
    expect(isPerfLoggingEnabled()).toBe(true);
    const s2 = startPerfMeasure('mawari:vault-save');
    s2.finish({ frames: 120, format: 'image/jpeg', bytes: 5_000_000 });
    expect(infoSpy).toHaveBeenCalledWith(
      '[mawari:perf] mawari:vault-save',
      expect.objectContaining({
        frames: 120,
        format: 'image/jpeg',
        bytes: 5_000_000,
      })
    );
  });
});

describe('normalizeVideoBlob & waitForPageVisible', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('sniffs MP4 ftyp and WebM EBML headers and wraps octet-stream/empty-type blobs', async () => {
    // ftyp box: [size(4), 'ftyp', 'isom', ...]
    const mp4Bytes = new Uint8Array([
      0x00, 0x00, 0x00, 0x18,
      0x66, 0x74, 0x79, 0x70, // ftyp
      0x69, 0x73, 0x6f, 0x6d, // isom
      0x00, 0x00, 0x02, 0x00,
    ]);
    const octetMp4 = new Blob([mp4Bytes], { type: 'application/octet-stream' });
    const normMp4 = await normalizeVideoBlob(octetMp4);
    expect(normMp4.type).toBe('video/mp4');
    expect(normMp4.size).toBe(octetMp4.size);

    const webmBytes = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81]);
    const emptyWebm = new Blob([webmBytes], { type: '' });
    const normWebm = await normalizeVideoBlob(emptyWebm);
    expect(normWebm.type).toBe('video/webm');

    const alreadyMp4 = new Blob([mp4Bytes], { type: 'video/mp4' });
    expect(await normalizeVideoBlob(alreadyMp4)).toBe(alreadyMp4);
  });

  it('rejects JSON/HTML error payloads returned in place of video', async () => {
    const jsonErr = new Blob([JSON.stringify({ error: 'expired' })], {
      type: 'application/octet-stream',
    });
    await expect(normalizeVideoBlob(jsonErr)).rejects.toThrow(/不是有效视频文件/);

    const htmlErr = new Blob(['<!DOCTYPE html><html><body>502</body></html>'], {
      type: '',
    });
    await expect(normalizeVideoBlob(htmlErr)).rejects.toThrow(/不是有效视频文件/);
  });

  it('pauses loadVideoFromBlob while document is hidden and resumes when visible without timing out', async () => {
    const env = setupMockBrowserDom({ loadEvent: 'loadeddata', videoDuration: 2 });
    const visListeners = new Set<() => void>();
    let visState: DocumentVisibilityState = 'hidden';
    const docMock: any = (globalThis as any).document;
    Object.defineProperty(docMock, 'visibilityState', {
      configurable: true,
      get: () => visState,
    });
    docMock.addEventListener = (type: string, fn: () => void) => {
      if (type === 'visibilitychange') visListeners.add(fn);
    };
    docMock.removeEventListener = (type: string, fn: () => void) => {
      if (type === 'visibilitychange') visListeners.delete(fn);
    };

    const waitingSpy = vi.fn();
    const waitPromise = waitForPageVisible(undefined, waitingSpy);
    expect(waitingSpy).toHaveBeenCalledTimes(1);

    const loadPromise = loadVideoFromBlob(new Blob(['mp4'], { type: 'video/mp4' }), undefined, {
      timeoutMs: 40,
    });

    // Stay hidden past timeoutMs -> MUST NOT time out or even create <video> yet
    await new Promise((r) => setTimeout(r, 80));
    expect(env.videos).toHaveLength(0);

    // Switch back to visible -> both waitForPageVisible and loadVideoFromBlob complete cleanly
    visState = 'visible';
    for (const fn of Array.from(visListeners)) fn();

    await expect(waitPromise).resolves.toBeUndefined();
    const loaded = await loadPromise;
    expect(loaded.duration).toBe(2);
    expect(env.videos).toHaveLength(1);
    expect(visListeners.size).toBe(0);
  });

  it('aborts waitForPageVisible cleanly with AbortError when cancelled while hidden', async () => {
    setupMockBrowserDom({ loadEvent: 'loadeddata', videoDuration: 2 });
    const visListeners = new Set<() => void>();
    const docMock: any = (globalThis as any).document;
    Object.defineProperty(docMock, 'visibilityState', {
      configurable: true,
      get: () => 'hidden',
    });
    docMock.addEventListener = (type: string, fn: () => void) => {
      if (type === 'visibilitychange') visListeners.add(fn);
    };
    docMock.removeEventListener = (type: string, fn: () => void) => {
      if (type === 'visibilitychange') visListeners.delete(fn);
    };

    const ac = new AbortController();
    const p = waitForPageVisible(ac.signal);
    expect(visListeners.size).toBe(1);
    ac.abort();
    await expect(p).rejects.toMatchObject({ name: 'AbortError' });
    expect(visListeners.size).toBe(0);
  });
});
