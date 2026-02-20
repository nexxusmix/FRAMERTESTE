import type { FacePoint, FaceData } from "@/types/tryon";

// ─── MediaPipe Face Mesh landmark indices ─────────────────────────────────

/** Iris centers (only available with refineLandmarks: true) */
const LEFT_IRIS_CENTER = 468;
const RIGHT_IRIS_CENTER = 473;

/** Fallback eye-corner landmarks used when iris detection is unavailable */
const LEFT_EYE_OUTER = 33;
const LEFT_EYE_INNER = 133;
const RIGHT_EYE_INNER = 362;
const RIGHT_EYE_OUTER = 263;

/** Nose landmarks */
const NOSE_BRIDGE = 6; // between eyebrows, top of nose
const NOSE_TIP = 4;

// ─── Smoothing ────────────────────────────────────────────────────────────

/**
 * Simple exponential moving average (EMA) smoother.
 * Reduces per-frame jitter without introducing too much lag.
 */
export class EMAFilter {
  private alpha: number;
  private prev: number | null = null;

  constructor(alpha = 0.35) {
    this.alpha = alpha;
  }

  update(value: number): number {
    if (this.prev === null) {
      this.prev = value;
      return value;
    }
    this.prev = this.alpha * value + (1 - this.alpha) * this.prev;
    return this.prev;
  }

  reset() {
    this.prev = null;
  }
}

/** EMA filter set for a single 3-D landmark */
export class LandmarkFilter {
  x = new EMAFilter();
  y = new EMAFilter();
  z = new EMAFilter();

  update(pt: FacePoint): FacePoint {
    return {
      x: this.x.update(pt.x),
      y: this.y.update(pt.y),
      z: pt.z !== undefined ? this.z.update(pt.z) : undefined,
    };
  }

  reset() {
    this.x.reset();
    this.y.reset();
    this.z.reset();
  }
}

// ─── Main processor ────────────────────────────────────────────────────────

/**
 * Converts raw MediaPipe Face Mesh landmarks (normalized 0-1) into
 * pixel-space FaceData ready for rendering.
 *
 * Expects landmarks as returned by FaceMesh.onResults:
 *   results.multiFaceLandmarks[0]  — array of {x, y, z}
 */
export function extractFaceData(
  rawLandmarks: Array<{ x: number; y: number; z: number }>,
  canvasWidth: number,
  canvasHeight: number,
  filters: { left: LandmarkFilter; right: LandmarkFilter }
): FaceData {
  const toPixel = (lm: { x: number; y: number; z?: number }): FacePoint => ({
    x: lm.x * canvasWidth,
    y: lm.y * canvasHeight,
    z: lm.z,
  });

  // Use iris centers when available (refineLandmarks=true adds indices 468-477)
  const hasIris = rawLandmarks.length > 468;

  const rawLeft = hasIris
    ? rawLandmarks[LEFT_IRIS_CENTER]
    : midpoint(rawLandmarks[LEFT_EYE_OUTER], rawLandmarks[LEFT_EYE_INNER]);

  const rawRight = hasIris
    ? rawLandmarks[RIGHT_IRIS_CENTER]
    : midpoint(rawLandmarks[RIGHT_EYE_INNER], rawLandmarks[RIGHT_EYE_OUTER]);

  const leftPx = toPixel(filters.left.update(rawLeft));
  const rightPx = toPixel(filters.right.update(rawRight));

  const eyeDistance = dist2D(leftPx, rightPx);
  const eyeCenter: FacePoint = {
    x: (leftPx.x + rightPx.x) / 2,
    y: (leftPx.y + rightPx.y) / 2,
  };
  const tiltAngle = Math.atan2(
    rightPx.y - leftPx.y,
    rightPx.x - leftPx.x
  );

  // Pass full pixel-space landmarks for potential debug rendering
  const landmarks = rawLandmarks.map(toPixel);

  return { landmarks, eyeDistance, eyeCenter, tiltAngle };
}

// ─── Canvas glasses drawing ────────────────────────────────────────────────

import type { TryonConfig } from "@/types/tryon";

/**
 * Draws glasses on a canvas at the correct position, scale and rotation.
 *
 * If a pre-loaded HTMLImageElement is supplied the PNG will be used;
 * otherwise a vector fallback is drawn matching the product's frameStyle.
 */
export function renderGlassesOnCanvas(
  ctx: CanvasRenderingContext2D,
  face: FaceData,
  config: TryonConfig,
  glassesImage: HTMLImageElement | null
) {
  const { eyeCenter, eyeDistance, tiltAngle } = face;

  const cx = eyeCenter.x + config.offsetX * eyeDistance;
  const cy = eyeCenter.y + config.offsetY * eyeDistance;
  const glassesWidth = eyeDistance * config.scaleFactor;
  const angle = tiltAngle + config.tiltCorrection;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  if (glassesImage && glassesImage.complete && glassesImage.naturalWidth > 0) {
    // ── PNG overlay ──────────────────────────────────────────────────────
    const aspect = glassesImage.naturalWidth / glassesImage.naturalHeight;
    const drawW = glassesWidth;
    const drawH = drawW / aspect;
    ctx.drawImage(glassesImage, -drawW / 2, -drawH / 2, drawW, drawH);
  } else {
    // ── Canvas vector fallback ───────────────────────────────────────────
    drawCanvasGlasses(ctx, glassesWidth, config);
  }

  ctx.restore();
}

function drawCanvasGlasses(
  ctx: CanvasRenderingContext2D,
  width: number,
  config: TryonConfig
) {
  const h = width * 0.38; // glasses height relative to width
  const lensW = width * 0.42;
  const lensH = h * 0.88;
  const leftCX = -width / 2 + lensW / 2;
  const rightCX = width / 2 - lensW / 2;
  const lineW = Math.max(2.5, width * 0.024);

  ctx.strokeStyle = config.frameColor;
  ctx.lineWidth = lineW;
  ctx.fillStyle = "rgba(120, 160, 200, 0.12)"; // subtle tinted lens

  if (config.frameStyle === "sport") {
    // Wide shield / wraparound
    const shieldW = width * 0.88;
    ctx.beginPath();
    roundRect(ctx, -shieldW / 2, -lensH / 2, shieldW, lensH, lensH * 0.22);
    ctx.fill();
    ctx.stroke();
    // Nose bridge divider
    ctx.beginPath();
    ctx.moveTo(-lineW / 2, -lensH * 0.45);
    ctx.lineTo(-lineW / 2, lensH * 0.45);
    ctx.moveTo(lineW / 2, -lensH * 0.45);
    ctx.lineTo(lineW / 2, lensH * 0.45);
    ctx.stroke();
    // Temples
    drawTemples(ctx, shieldW / 2, 0, width * 0.18, lineW);
    return;
  }

  // ── Left & right lenses ────────────────────────────────────────────────
  if (config.frameStyle === "round") {
    ctx.beginPath();
    ctx.ellipse(leftCX, 0, lensW / 2, lensH / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(rightCX, 0, lensW / 2, lensH / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (config.frameStyle === "aviator") {
    drawAviatorLens(ctx, leftCX, lensW, lensH);
    drawAviatorLens(ctx, rightCX, lensW, lensH);
  } else {
    // square / default
    const r = lensH * 0.18;
    ctx.beginPath();
    roundRect(ctx, leftCX - lensW / 2, -lensH / 2, lensW, lensH, r);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    roundRect(ctx, rightCX - lensW / 2, -lensH / 2, lensW, lensH, r);
    ctx.fill();
    ctx.stroke();
  }

  // ── Bridge ─────────────────────────────────────────────────────────────
  const bridgeGap = width - lensW * 2;
  ctx.beginPath();
  ctx.moveTo(leftCX + lensW / 2, 0);
  // slight arch
  ctx.quadraticCurveTo(0, -lineW * 2, rightCX - lensW / 2, 0);
  ctx.stroke();

  // ── Temples ────────────────────────────────────────────────────────────
  drawTemples(ctx, width / 2 - lensW / 2 + lensW, 0, width * 0.18, lineW);

  void bridgeGap; // used only indirectly above
}

function drawAviatorLens(
  ctx: CanvasRenderingContext2D,
  cx: number,
  w: number,
  h: number
) {
  const topH = h * 0.35;
  const botH = h * 0.65;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, -topH);
  ctx.lineTo(cx + w / 2, -topH);
  ctx.quadraticCurveTo(cx + w / 2 + w * 0.08, botH * 0.3, cx, botH);
  ctx.quadraticCurveTo(cx - w / 2 - w * 0.08, botH * 0.3, cx - w / 2, -topH);
  ctx.fill();
  ctx.stroke();
}

function drawTemples(
  ctx: CanvasRenderingContext2D,
  fromRightX: number,
  y: number,
  len: number,
  lw: number
) {
  ctx.lineWidth = lw;
  // right temple
  ctx.beginPath();
  ctx.moveTo(fromRightX, y);
  ctx.lineTo(fromRightX + len, y + len * 0.15);
  ctx.stroke();
  // left temple (mirror)
  ctx.beginPath();
  ctx.moveTo(-fromRightX, y);
  ctx.lineTo(-fromRightX - len, y + len * 0.15);
  ctx.stroke();
}

// ─── Helpers ───────────────────────────────────────────────────────────────

function midpoint(
  a: { x: number; y: number },
  b: { x: number; y: number }
): { x: number; y: number; z: number } {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: 0 };
}

function dist2D(a: FacePoint, b: FacePoint): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/** Polyfill for ctx.roundRect which may not exist in older browsers */
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
