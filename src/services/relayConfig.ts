import type { RelayConfig, VideoAdapterPreset, VideoResolution } from '../types/asset';

const CONFIG_STORAGE_KEY = 'taisi_relay_config_v1';
const SESSION_KEY_STORAGE = 'taisi_relay_api_key_session_v1';

export interface RelayChannelPreset {
  id: string;
  label: string;
  badge: string;
  baseUrl: string;
  imageModel: string;
  imageEditModel: string;
  videoModel: string;
  videoAdapterPreset: VideoAdapterPreset;
  hint: string;
}

export const RELAY_CHANNEL_PRESETS: RelayChannelPreset[] = [
  {
    id: 'vibeshell',
    label: 'VibeShell 中转',
    badge: '推荐',
    baseUrl: 'https://vibeshell.ai/v1',
    imageModel: 'openai/gpt-image-2.6-sunburst',
    imageEditModel: 'openai/gpt-image-2.6-sunburst',
    videoModel: 'muse/muse-video-2.0',
    videoAdapterPreset: 'json-first-last',
    hint: '兼容 OpenAI 协议的中转站，支持生图与视频模型。',
  },
  {
    id: 'openai-compat',
    label: 'OpenAI 兼容站',
    badge: '通用',
    baseUrl: 'https://api.openai.com/v1',
    imageModel: 'gpt-image-1',
    imageEditModel: 'gpt-image-1',
    videoModel: 'sora-2',
    videoAdapterPreset: 'openai-multipart',
    hint: '标准 /v1/images/* 与 /v1/videos multipart 接口。',
  },
  {
    id: 'custom',
    label: '自定义中转站',
    badge: '自由',
    baseUrl: '',
    imageModel: '',
    imageEditModel: '',
    videoModel: '',
    videoAdapterPreset: 'json-first-last',
    hint: '自由填写任意中转站 Base URL、模型与字段映射。',
  },
];

export interface VideoModelCapabilities {
  supportedResolutions: VideoResolution[];
  supportedDurations?: number[];
  supportsLastFrame?: boolean;
}

export interface VideoModelSuggestion {
  id: string;
  label: string;
  lastFrameHint: 'yes' | 'maybe' | 'no';
  priceHint: string;
  supportedResolutions: VideoResolution[];
  supportedDurations?: number[];
}

export const VIDEO_MODEL_SUGGESTIONS: VideoModelSuggestion[] = [
  { id: 'muse/muse-video-2.0', label: 'muse/muse-video-2.0', lastFrameHint: 'yes', priceHint: '默认推荐 · 720p ~$0.08/s', supportedResolutions: ['720p'] },
  { id: 'vibeshell/pi-h3', label: 'vibeshell/pi-h3', lastFrameHint: 'yes', priceHint: 'VibeShell pi-H3 1.5 · 720p ~$0.10/s', supportedResolutions: ['720p'] },
  { id: 'kling/kling-4.0-flash', label: 'kling/kling-4.0-flash', lastFrameHint: 'yes', priceHint: 'Kling 4.0 Flash · 720p ~$0.085/s', supportedResolutions: ['720p'] },
  { id: 'vidu/vidu-q4', label: 'vidu/vidu-q4', lastFrameHint: 'yes', priceHint: 'Vidu Q4 · 720p/1080p ~$0.076/s', supportedResolutions: ['720p', '1080p'] },
  { id: 'google/omni-1.2-flash', label: 'google/omni-1.2-flash', lastFrameHint: 'yes', priceHint: 'Google Omni 1.2 Flash · 720p/1080p ~$0.07/s', supportedResolutions: ['720p', '1080p'] },
  { id: 'pixverse/pixverse-v7', label: 'pixverse/pixverse-v7', lastFrameHint: 'yes', priceHint: 'PixVerse V7 · 720p/1080p ~$0.071/s', supportedResolutions: ['720p', '1080p'] },
  { id: 'alibaba/happywan-prime', label: 'alibaba/happywan-prime', lastFrameHint: 'yes', priceHint: 'Alibaba HappyWan Prime · 720p/1080p ~$0.14/s', supportedResolutions: ['720p', '1080p'] },
  { id: 'kling/kling-4.5-preview', label: 'kling/kling-4.5-preview', lastFrameHint: 'yes', priceHint: 'Kling 4.5 Preview · 1080p ~$0.225/s', supportedResolutions: ['1080p'] },
  { id: 'alibaba/wan-3.0', label: 'alibaba/wan-3.0', lastFrameHint: 'maybe', priceHint: 'Alibaba Wan 3.0 · 720p/1080p ~$0.10/s', supportedResolutions: ['720p', '1080p'] },
  { id: 'kling/kling-4.0', label: 'kling/kling-4.0', lastFrameHint: 'maybe', priceHint: 'Kling 4.0 · 720p/1080p ~$0.145/s', supportedResolutions: ['720p', '1080p'] },
];

/**
 * 解析 Vibeshell `/v1/videos/models` 单条模型的分辨率、时长与尾帧能力。
 * 优先读取 `supported_resolutions`，缺失时从 `pricing_skus` 的键名推断（例如 `duration_seconds_720p`）。
 */
export function parseVideoModelCapabilities(raw: any): VideoModelCapabilities {
  const resSet = new Set<VideoResolution>();

  if (Array.isArray(raw?.supported_resolutions) && raw.supported_resolutions.length > 0) {
    for (const r of raw.supported_resolutions) {
      const lower = String(r || '').trim().toLowerCase();
      if (lower === '720p') resSet.add('720p');
      else if (lower === '1080p') resSet.add('1080p');
    }
  } else if (raw?.pricing_skus && typeof raw.pricing_skus === 'object') {
    for (const key of Object.keys(raw.pricing_skus)) {
      const lower = key.toLowerCase();
      if (lower.includes('720p')) resSet.add('720p');
      if (lower.includes('1080p')) resSet.add('1080p');
    }
  }

  const supportedResolutions: VideoResolution[] =
    resSet.size > 0
      ? (['720p', '1080p'] as VideoResolution[]).filter((r) => resSet.has(r))
      : ['720p', '1080p'];

  let supportedDurations: number[] | undefined;
  if (Array.isArray(raw?.supported_durations) && raw.supported_durations.length > 0) {
    const pos = raw.supported_durations
      .map((n: any) => Number(n))
      .filter((n: number) => Number.isFinite(n) && n > 0);
    if (pos.length > 0) {
      supportedDurations = Array.from(new Set<number>(pos)).sort((a, b) => a - b);
    }
  }

  let supportsLastFrame: boolean | undefined;
  if (Array.isArray(raw?.supported_frame_images) && raw.supported_frame_images.length > 0) {
    supportsLastFrame = raw.supported_frame_images.includes('last_frame');
  }

  return {
    supportedResolutions,
    ...(supportedDurations ? { supportedDurations } : {}),
    ...(supportsLastFrame !== undefined ? { supportsLastFrame } : {}),
  };
}

export function getVideoModelCapabilities(
  modelId: string,
  liveMap?: Record<string, VideoModelCapabilities>
): VideoModelCapabilities {
  const id = (modelId || '').trim();
  if (id && liveMap && liveMap[id]) {
    return liveMap[id];
  }
  const preset = VIDEO_MODEL_SUGGESTIONS.find((m) => m.id === id);
  if (preset) {
    return {
      supportedResolutions: preset.supportedResolutions,
      ...(preset.supportedDurations ? { supportedDurations: preset.supportedDurations } : {}),
      supportsLastFrame: preset.lastFrameHint !== 'no',
    };
  }
  return { supportedResolutions: ['720p', '1080p'] };
}

export function coerceResolutionForModel(
  res: VideoResolution,
  caps: VideoModelCapabilities
): VideoResolution {
  if (caps.supportedResolutions.includes(res)) return res;
  return caps.supportedResolutions[0] || '720p';
}

export function coerceDurationForModel(
  sec: 5 | 6 | 8 | 10,
  caps: VideoModelCapabilities
): 5 | 6 | 8 | 10 {
  const allowed = caps.supportedDurations;
  if (!allowed || allowed.length === 0 || allowed.includes(sec)) return sec;
  const choices: Array<5 | 6 | 8 | 10> = [5, 6, 8, 10];
  const valid = choices.filter((c) => allowed.includes(c));
  if (valid.length === 0) return sec;
  let best = valid[0];
  for (const c of valid) {
    if (Math.abs(c - sec) < Math.abs(best - sec)) {
      best = c;
    }
  }
  return best;
}

export const VIDEO_ADAPTER_PRESETS: Record<
  Exclude<VideoAdapterPreset, 'custom'>,
  {
    label: string;
    desc: string;
    submitPath: string;
    statusPath: string;
    contentPath: string;
    requestFormat: 'multipart' | 'json';
    firstFrameField: string;
    lastFrameField: string;
  }
> = {
  'openai-multipart': {
    label: 'OpenAI Multipart',
    desc: 'POST /v1/videos（FormData），使用 input_reference 传递首帧。',
    submitPath: '/v1/videos',
    statusPath: '/v1/videos/{id}',
    contentPath: '/v1/videos/{id}/content',
    requestFormat: 'multipart',
    firstFrameField: 'input_reference',
    lastFrameField: '',
  },
  'json-first-last': {
    label: 'JSON 首尾帧（推荐）',
    desc: 'POST /v1/videos（JSON），以 first_frame_image / last_frame_image 锁定同一张正面图。',
    submitPath: '/v1/videos',
    statusPath: '/v1/videos/{id}',
    contentPath: '/v1/videos/{id}/content',
    requestFormat: 'json',
    firstFrameField: 'first_frame_image',
    lastFrameField: 'last_frame_image',
  },
  'json-images-array': {
    label: 'JSON 图片数组',
    desc: 'POST /v1/videos（JSON），以 images: [首帧, 尾帧] 传递两张关键帧。',
    submitPath: '/v1/videos',
    statusPath: '/v1/videos/{id}',
    contentPath: '/v1/videos/{id}/content',
    requestFormat: 'json',
    firstFrameField: 'images',
    lastFrameField: 'images',
  },
};

export function getDefaultRelayConfig(): RelayConfig {
  const adapter = VIDEO_ADAPTER_PRESETS['json-first-last'];
  return {
    baseUrl: 'https://vibeshell.ai/v1',
    apiKey: '',
    rememberKey: true,
    imageModel: 'openai/gpt-image-2.6-sunburst',
    imageEditModel: 'openai/gpt-image-2.6-sunburst',
    imageApiMode: 'auto',
    videoModel: 'muse/muse-video-2.0',
    videoResolution: '720p',
    videoAdapterPreset: 'json-first-last',
    videoSubmitPath: adapter.submitPath,
    videoStatusPath: adapter.statusPath,
    videoContentPath: adapter.contentPath,
    videoRequestFormat: adapter.requestFormat,
    firstFrameField: adapter.firstFrameField,
    lastFrameField: adapter.lastFrameField,
    corsProxyUrl: '',
  };
}

export function applyVideoAdapterPreset(
  cfg: RelayConfig,
  preset: VideoAdapterPreset
): RelayConfig {
  if (preset === 'custom') {
    return { ...cfg, videoAdapterPreset: 'custom' };
  }
  const spec = VIDEO_ADAPTER_PRESETS[preset];
  return {
    ...cfg,
    videoAdapterPreset: preset,
    videoSubmitPath: spec.submitPath,
    videoStatusPath: spec.statusPath,
    videoContentPath: spec.contentPath,
    videoRequestFormat: spec.requestFormat,
    firstFrameField: spec.firstFrameField,
    lastFrameField: spec.lastFrameField,
  };
}

export function doesConfigSupportLastFrame(cfg: RelayConfig): boolean {
  if (cfg.videoAdapterPreset === 'json-images-array') return true;
  if (cfg.videoAdapterPreset === 'openai-multipart') {
    return Boolean(cfg.lastFrameField.trim());
  }
  return Boolean(cfg.lastFrameField.trim());
}

/**
 * 规范化中转站 URL，避免出现 /v1/v1 或尾部重复端点。
 */
export function normalizeRelayUrl(baseUrl: string, path: string): string {
  let cleanBase = baseUrl.trim().replace(/\/+$/, '');
  if (!cleanBase) return '';

  // Strip accidentally pasted endpoint paths
  cleanBase = cleanBase
    .replace(/\/chat\/completions$/i, '')
    .replace(/\/images\/generations$/i, '')
    .replace(/\/images\/edits$/i, '')
    .replace(/\/models$/i, '')
    .replace(/\/videos$/i, '');

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  // Avoid duplicate /v1 when baseUrl already ends with /v1 (or /vN)
  const hasVersionSuffix = /\/v\d+$/i.test(cleanBase);
  if (hasVersionSuffix && /^\/v\d+\//i.test(normalizedPath)) {
    const stripped = normalizedPath.replace(/^\/v\d+/i, '');
    return `${cleanBase}${stripped}`;
  }

  return `${cleanBase}${normalizedPath}`;
}

export function applyCorsProxy(targetUrl: string, corsProxyUrl?: string): string {
  const proxy = (corsProxyUrl || '').trim();
  if (!proxy) return targetUrl;
  if (proxy.includes('{url}')) {
    return proxy.replace('{url}', encodeURIComponent(targetUrl));
  }
  return `${proxy.replace(/\/+$/, '')}/${targetUrl}`;
}

export function loadRelayConfig(): RelayConfig {
  const defaults = getDefaultRelayConfig();
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    const sessionKey = sessionStorage.getItem(SESSION_KEY_STORAGE) || '';
    if (!raw) {
      return { ...defaults, rememberKey: true, apiKey: sessionKey };
    }
    const parsed = JSON.parse(raw) as Partial<RelayConfig>;
    const localKey = typeof parsed.apiKey === 'string' ? parsed.apiKey : '';
    const apiKey = localKey || sessionKey;
    const rawVideoModel = parsed.videoModel;
    const videoModel =
      !rawVideoModel || rawVideoModel === 'wan2.2-kf2v-flash'
        ? defaults.videoModel
        : rawVideoModel;
    const videoResolution: VideoResolution =
      parsed.videoResolution === '1080p' ? '1080p' : '720p';
    return {
      ...defaults,
      ...parsed,
      videoModel,
      videoResolution,
      rememberKey: true,
      apiKey,
    };
  } catch {
    return defaults;
  }
}

export function saveRelayConfig(cfg: RelayConfig): void {
  const cleaned: RelayConfig = {
    ...cfg,
    rememberKey: true,
    baseUrl: cfg.baseUrl.trim(),
    apiKey: cfg.apiKey.trim(),
    imageModel: cfg.imageModel.trim(),
    imageEditModel: cfg.imageEditModel.trim(),
    videoModel: cfg.videoModel.trim(),
    videoResolution: cfg.videoResolution === '1080p' ? '1080p' : '720p',
    videoSubmitPath: cfg.videoSubmitPath.trim() || '/v1/videos',
    videoStatusPath: cfg.videoStatusPath.trim() || '/v1/videos/{id}',
    videoContentPath: cfg.videoContentPath.trim() || '/v1/videos/{id}/content',
    firstFrameField: cfg.firstFrameField.trim(),
    lastFrameField: cfg.lastFrameField.trim(),
    corsProxyUrl: cfg.corsProxyUrl.trim(),
  };

  try {
    sessionStorage.removeItem(SESSION_KEY_STORAGE);
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(cleaned));
  } catch {
    // ignore quota / storage restrictions
  }
}

export function hasRelayCredentials(cfg: RelayConfig): boolean {
  return Boolean(cfg.baseUrl.trim() && cfg.apiKey.trim());
}
