export interface ElasticPullState {
  active: boolean;
  /** Pull origin in canvas CSS pixels */
  originX: number;
  originY: number;
  /** Current pull displacement in canvas CSS pixels */
  dx: number;
  dy: number;
  /** Spring velocity for release rebound */
  vx: number;
  vy: number;
  /** Influence radius in canvas CSS pixels */
  radius: number;
}

export function createInitialPullState(): ElasticPullState {
  return {
    active: false,
    originX: 0,
    originY: 0,
    dx: 0,
    dy: 0,
    vx: 0,
    vy: 0,
    radius: 120,
  };
}

/**
 * Step spring-damper rebound when pointer is released.
 * Returns true if still animating.
 */
export function stepElasticRebound(pull: ElasticPullState, dtSec: number): boolean {
  if (pull.active) return true;
  if (Math.abs(pull.dx) < 0.25 && Math.abs(pull.dy) < 0.25 && Math.abs(pull.vx) < 0.5 && Math.abs(pull.vy) < 0.5) {
    pull.dx = 0;
    pull.dy = 0;
    pull.vx = 0;
    pull.vy = 0;
    return false;
  }
  const dt = Math.min(dtSec, 0.04);
  const stiffness = 260;
  const damping = 18;
  const ax = -stiffness * pull.dx - damping * pull.vx;
  const ay = -stiffness * pull.dy - damping * pull.vy;
  pull.vx += ax * dt;
  pull.vy += ay * dt;
  pull.dx += pull.vx * dt;
  pull.dy += pull.vy * dt;
  return true;
}

function drawTexturedTriangle(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | HTMLCanvasElement,
  sx0: number, sy0: number, sx1: number, sy1: number, sx2: number, sy2: number,
  dx0: number, dy0: number, dx1: number, dy1: number, dx2: number, dy2: number
) {
  const denom = (sx1 - sx0) * (sy2 - sy0) - (sx2 - sx0) * (sy1 - sy0);
  if (Math.abs(denom) < 1e-4) return;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(dx0, dy0);
  ctx.lineTo(dx1, dy1);
  ctx.lineTo(dx2, dy2);
  ctx.closePath();
  ctx.clip();

  const a = ((dx1 - dx0) * (sy2 - sy0) - (dx2 - dx0) * (sy1 - sy0)) / denom;
  const b = ((dy1 - dy0) * (sy2 - sy0) - (dy2 - dy0) * (sy1 - sy0)) / denom;
  const c = ((dx2 - dx0) * (sx1 - sx0) - (dx1 - dx0) * (sx2 - sx0)) / denom;
  const d = ((dy2 - dy0) * (sx1 - sx0) - (dy1 - dy0) * (sx2 - sx0)) / denom;
  const e = dx0 - a * sx0 - c * sy0;
  const f = dy0 - b * sx0 - d * sy0;

  ctx.transform(a, b, c, d, e, f);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}

/**
 * Draw an image onto ctx with localized Gaussian elastic deformation.
 */
export function drawElasticDeformedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | HTMLCanvasElement,
  destX: number,
  destY: number,
  destW: number,
  destH: number,
  pull: ElasticPullState
): void {
  const mag = Math.hypot(pull.dx, pull.dy);
  if (mag < 0.3) {
    ctx.drawImage(img, destX, destY, destW, destH);
    return;
  }

  const srcW = img instanceof HTMLImageElement ? img.naturalWidth || img.width : img.width;
  const srcH = img instanceof HTMLImageElement ? img.naturalHeight || img.height : img.height;
  if (!srcW || !srcH) return;

  const cols = 14;
  const rows = 22;
  const r2 = Math.max(1600, 2 * pull.radius * pull.radius);

  // Precompute displaced grid vertices
  const vx: number[] = new Array((rows + 1) * (cols + 1));
  const vy: number[] = new Array((rows + 1) * (cols + 1));

  for (let r = 0; r <= rows; r++) {
    const ty = r / rows;
    const py = destY + ty * destH;
    for (let c = 0; c <= cols; c++) {
      const tx = c / cols;
      const px = destX + tx * destW;
      const dist2 = (px - pull.originX) ** 2 + (py - pull.originY) ** 2;
      const weight = Math.exp(-dist2 / r2);
      const idx = r * (cols + 1) + c;
      vx[idx] = px + pull.dx * weight;
      vy[idx] = py + pull.dy * weight;
    }
  }

  for (let r = 0; r < rows; r++) {
    const sy0 = (r / rows) * srcH;
    const sy1 = ((r + 1) / rows) * srcH;
    for (let c = 0; c < cols; c++) {
      const sx0 = (c / cols) * srcW;
      const sx1 = ((c + 1) / cols) * srcW;

      const i00 = r * (cols + 1) + c;
      const i10 = i00 + 1;
      const i01 = i00 + (cols + 1);
      const i11 = i01 + 1;

      drawTexturedTriangle(
        ctx,
        img,
        sx0, sy0, sx1, sy0, sx0, sy1,
        vx[i00], vy[i00], vx[i10], vy[i10], vx[i01], vy[i01]
      );
      drawTexturedTriangle(
        ctx,
        img,
        sx1, sy0, sx1, sy1, sx0, sy1,
        vx[i10], vy[i10], vx[i11], vy[i11], vx[i01], vy[i01]
      );
    }
  }
}
