export type ImageTo3DProvider = 'tencent' | 'meshy' | 'tripo';

export interface ImageTo3DConfig {
  provider: ImageTo3DProvider;
  apiKey: string;
  corsProxy?: string;
}

const STORAGE_KEY = 'taisi_img23d_config_v1';

export function loadImageTo3DConfig(): ImageTo3DConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        provider:
          parsed.provider === 'tripo'
            ? 'tripo'
            : parsed.provider === 'meshy'
            ? 'meshy'
            : 'tencent',
        apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
        corsProxy: typeof parsed.corsProxy === 'string' ? parsed.corsProxy : '',
      };
    }
  } catch {
    // ignore
  }
  return { provider: 'tencent', apiKey: '', corsProxy: '' };
}

export function saveImageTo3DConfig(cfg: ImageTo3DConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // ignore
  }
}

function applyProxy(url: string, proxy?: string): string {
  const p = (proxy || '').trim();
  if (!p) return url;
  if (p.includes('{url}')) return p.replace('{url}', encodeURIComponent(url));
  return `${p.replace(/\/+$/, '')}/${url}`;
}

function fileToDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('读取图片失败'));
    reader.readAsDataURL(file);
  });
}

export async function generateGlbFromImage(
  imageFile: File,
  config: ImageTo3DConfig,
  onProgress?: (status: string, pct: number) => void,
  signal?: AbortSignal
): Promise<string> {
  const key = config.apiKey.trim();
  if (!key) throw new Error('请先填写 Image-to-3D API Key');

  if (config.provider === 'tencent') {
    onProgress?.('正在上传图片至腾讯云混元 3D...', 8);
    const dataUrl = await fileToDataUrl(imageFile);
    const b64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
    const submitUrl = applyProxy('https://tokenhub.tencentmaas.com/v1/api/3d/submit', config.corsProxy);
    const createRes = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'hy-3d-3.6-flash',
        image_base64: b64,
        result_format: 'GLB',
        enable_pbr: true,
      }),
      signal,
    });
    if (!createRes.ok) {
      const txt = await createRes.text().catch(() => '');
      throw new Error(`混元 3D 提交失败 (${createRes.status}): ${txt.slice(0, 140)}`);
    }
    const created = await createRes.json();
    const jobId = created.id;
    if (!jobId) throw new Error('混元 3D 未返回任务 ID');

    const queryUrl = applyProxy('https://tokenhub.tencentmaas.com/v1/api/3d/query', config.corsProxy);
    const findGlb = (obj: any): string | null => {
      if (!obj) return null;
      if (typeof obj === 'string' && obj.toLowerCase().includes('.glb') && obj.startsWith('http')) return obj;
      if (Array.isArray(obj)) {
        for (const item of obj) {
          const u = findGlb(item);
          if (u) return u;
        }
      } else if (typeof obj === 'object') {
        if (String(obj.type || '').toUpperCase() === 'GLB' && typeof obj.url === 'string') return obj.url;
        for (const v of Object.values(obj)) {
          const u = findGlb(v);
          if (u) return u;
        }
      }
      return null;
    };

    for (let i = 0; i < 120; i++) {
      if (signal?.aborted) throw new Error('已取消');
      await new Promise((r) => setTimeout(r, 3500));
      const res = await fetch(queryUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ model: 'hy-3d-3.6-flash', id: jobId }),
        signal,
      });
      if (!res.ok) continue;
      const data = await res.json();
      const st = String(data.status || '').toLowerCase();
      const pct = Math.min(95, 15 + i * 3);
      onProgress?.(`混元 3D 生成中 (${st || 'running'})...`, pct);
      if (st === 'done' || st === 'succeeded' || st === 'success' || st === 'completed') {
        const glb = findGlb(data);
        if (glb) return applyProxy(glb, config.corsProxy);
        throw new Error('混元 3D 任务完成但未返回 GLB 链接');
      }
      if (st === 'fail' || st === 'failed' || st === 'error') {
        throw new Error(data.error?.message || '混元 3D 生成失败');
      }
    }
    throw new Error('混元 3D 生成超时');
  }

  if (config.provider === 'meshy') {
    onProgress?.('正在上传图片至 Meshy...', 8);
    const dataUrl = await fileToDataUrl(imageFile);
    const submitUrl = applyProxy('https://api.meshy.ai/openapi/v1/image-to-3d', config.corsProxy);
    const createRes = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image_url: dataUrl,
        enable_pbr: true,
        should_remesh: true,
        should_texture: true,
      }),
      signal,
    });
    if (!createRes.ok) {
      const txt = await createRes.text().catch(() => '');
      throw new Error(`Meshy 提交失败 (${createRes.status}): ${txt.slice(0, 140)}`);
    }
    const created = await createRes.json();
    const taskId = created.result;
    if (!taskId) throw new Error('Meshy 未返回任务 ID');

    const pollUrl = applyProxy(`https://api.meshy.ai/openapi/v1/image-to-3d/${taskId}`, config.corsProxy);
    for (let i = 0; i < 120; i++) {
      if (signal?.aborted) throw new Error('已取消');
      await new Promise((r) => setTimeout(r, 3000));
      const res = await fetch(pollUrl, {
        headers: { Authorization: `Bearer ${key}` },
        signal,
      });
      if (!res.ok) continue;
      const data = await res.json();
      const pct = typeof data.progress === 'number' ? data.progress : Math.min(95, 15 + i * 2);
      onProgress?.(`Meshy 生成 3D 中 (${data.status || 'RUNNING'})...`, pct);
      if (data.status === 'SUCCEEDED' && data.model_urls?.glb) {
        return applyProxy(data.model_urls.glb, config.corsProxy);
      }
      if (data.status === 'FAILED' || data.status === 'EXPIRED') {
        throw new Error(data.task_error?.message || 'Meshy 生成失败');
      }
    }
    throw new Error('Meshy 生成超时');
  }

  // Tripo3D v2 OpenAPI
  onProgress?.('正在上传图片至 Tripo3D...', 8);
  const uploadUrl = applyProxy('https://api.tripo3d.ai/v2/openapi/upload', config.corsProxy);
  const form = new FormData();
  form.append('file', imageFile, imageFile.name || 'portrait.png');
  const upRes = await fetch(uploadUrl, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}` },
    body: form,
    signal,
  });
  if (!upRes.ok) {
    const txt = await upRes.text().catch(() => '');
    throw new Error(`Tripo3D 上传失败 (${upRes.status}): ${txt.slice(0, 140)}`);
  }
  const upJson = await upRes.json();
  const fileToken = upJson?.data?.image_token;
  if (!fileToken) throw new Error('Tripo3D 未返回 image_token');

  const taskUrl = applyProxy('https://api.tripo3d.ai/v2/openapi/task', config.corsProxy);
  const submitRes = await fetch(taskUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      type: 'image_to_model',
      file: { type: imageFile.type.includes('png') ? 'png' : 'jpg', file_token: fileToken },
    }),
    signal,
  });
  if (!submitRes.ok) {
    const txt = await submitRes.text().catch(() => '');
    throw new Error(`Tripo3D 提交失败 (${submitRes.status}): ${txt.slice(0, 140)}`);
  }
  const submitJson = await submitRes.json();
  const taskId = submitJson?.data?.task_id;
  if (!taskId) throw new Error('Tripo3D 未返回 task_id');

  const pollUrl = applyProxy(`https://api.tripo3d.ai/v2/openapi/task/${taskId}`, config.corsProxy);
  for (let i = 0; i < 120; i++) {
    if (signal?.aborted) throw new Error('已取消');
    await new Promise((r) => setTimeout(r, 3000));
    const res = await fetch(pollUrl, {
      headers: { Authorization: `Bearer ${key}` },
      signal,
    });
    if (!res.ok) continue;
    const json = await res.json();
    const d = json?.data || {};
    const pct = typeof d.progress === 'number' ? d.progress : Math.min(95, 15 + i * 2);
    onProgress?.(`Tripo3D 生成 3D 中 (${d.status || 'running'})...`, pct);
    if (d.status === 'success' && (d.output?.model || d.output?.pbr_model)) {
      return applyProxy(d.output.pbr_model || d.output.model, config.corsProxy);
    }
    if (d.status === 'failed' || d.status === 'cancelled') {
      throw new Error('Tripo3D 生成失败');
    }
  }
  throw new Error('Tripo3D 生成超时');
}
