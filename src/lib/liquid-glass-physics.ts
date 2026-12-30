/**
 * Physically-inspired Apple Liquid Glass optical map generator.
 *
 * Computes a 2D convex squircle bezel height field and applies Snell's Law
 * (n1 * sin(theta_i) = n2 * sin(theta_t), crown glass n2 = 1.52) to encode:
 *   1. An SVG feDisplacementMap DataURL (R = dx, G = dy) with a distortion-free
 *      central optical plateau and physically refracting curved edges.
 *   2. A directional specular rim highlight DataURL simulating physical light
 *      catching the curved bezel.
 *
 * Results are cached in-memory by quantized geometry keys so scroll and
 * interaction stay locked at 60fps with zero per-frame canvas work.
 */

export interface LiquidGlassMaps {
  displacementUrl: string;
  specularUrl: string;
  maxScale: number;
}

interface MapParams {
  width: number;
  height: number;
  radius: number;
  bezelWidth: number;
  ior?: number;
  thickness?: number;
}

const mapCache = new Map<string, LiquidGlassMaps>();
const MAX_CACHE_ENTRIES = 64;

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/**
 * Signed distance and outward gradient for an axis-aligned rounded rectangle
 * centered at (0, 0) with half-extents (hx, hy) and corner radius r.
 * Returns { distInside, gx, gy } where distInside > 0 is inside the shape
 * and (gx, gy) is the unit inward normal pointing from the boundary toward center.
 */
function roundedRectInwardField(
  px: number,
  py: number,
  hx: number,
  hy: number,
  r: number
): { distInside: number; nx: number; ny: number } {
  const bx = hx - r;
  const by = hy - r;

  const ax = Math.abs(px);
  const ay = Math.abs(py);

  const qx = ax - bx;
  const qy = ay - by;

  const sx = px >= 0 ? 1 : -1;
  const sy = py >= 0 ? 1 : -1;

  if (qx > 0 && qy > 0) {
    // Corner arc region
    const len = Math.hypot(qx, qy);
    const sdf = len - r; // negative inside
    const distInside = -sdf;
    const inv = len > 1e-6 ? 1 / len : 0;
    // Outward normal is (sx * qx/len, sy * qy/len); inward normal negates it
    return {
      distInside,
      nx: -sx * qx * inv,
      ny: -sy * qy * inv,
    };
  }

  // Straight edge region
  if (qx > qy) {
    // Closest to left/right edge
    const sdf = qx - r;
    return {
      distInside: -sdf,
      nx: -sx,
      ny: 0,
    };
  } else {
    // Closest to top/bottom edge
    const sdf = qy - r;
    return {
      distInside: -sdf,
      nx: 0,
      ny: -sy,
    };
  }
}

/**
 * Smooth convex squircle-like bezel profile slope dh/dt for t in [0, 1].
 * At t = 0 (outer perimeter), surface curves steeply down; at t = 1 (plateau),
 * slope reaches 0 seamlessly so the inner content has zero optical warp.
 */
function bezelProfileSlope(t: number): number {
  // Height h(t) = (1 - (1 - t)^4)^(1/4), with gentle clamping near t -> 0
  const u = clamp(1 - t, 0, 0.965);
  const u3 = u * u * u;
  const u4 = u3 * u;
  const denom = Math.pow(Math.max(1 - u4, 1e-4), 0.75);
  return u3 / denom;
}

export function generateLiquidGlassMaps(params: MapParams): LiquidGlassMaps {
  // Quantize to 4px buckets to maximize cache reuse during responsive resize
  const rawW = Math.max(24, Math.round(params.width / 4) * 4);
  const rawH = Math.max(24, Math.round(params.height / 4) * 4);
  const maxR = Math.min(rawW, rawH) * 0.5;
  const radius = clamp(Math.round(params.radius), 4, Math.floor(maxR));
  const bezelWidth = clamp(
    Math.round(params.bezelWidth),
    6,
    Math.floor(Math.min(rawW, rawH) * 0.45)
  );
  const ior = params.ior ?? 1.52;
  const thickness = params.thickness ?? bezelWidth * 1.15;

  const cacheKey = `${rawW}x${rawH}_r${radius}_b${bezelWidth}_n${ior.toFixed(2)}_t${Math.round(thickness)}`;
  const cached = mapCache.get(cacheKey);
  if (cached) return cached;

  // Downsample internal canvas cleanly if element is large (fast & silky smooth)
  const maxDim = 320;
  const ratio = Math.min(1, maxDim / Math.max(rawW, rawH));
  const cw = Math.max(24, Math.round(rawW * ratio));
  const ch = Math.max(24, Math.round(rawH * ratio));

  const scaleX = rawW / cw;
  const scaleY = rawH / ch;
  const hx = rawW * 0.5;
  const hy = rawH * 0.5;

  // Precompute maximum physical deflection magnitude along the bezel
  const sampleCount = 64;
  const deflectionLUT = new Float32Array(sampleCount);
  const slopeLUT = new Float32Array(sampleCount);
  let maxDeflection = 0.001;

  for (let i = 0; i < sampleCount; i++) {
    const t = i / (sampleCount - 1);
    const slope = bezelProfileSlope(t);
    slopeLUT[i] = slope;
    const angleI = Math.atan(slope);
    const sinI = Math.sin(angleI);
    const sinT = clamp(sinI / ior, -0.999, 0.999);
    const angleT = Math.asin(sinT);
    // Lateral ray shift through refractive medium
    const shift = thickness * Math.sin(angleI - angleT) / Math.max(Math.cos(angleT), 0.15);
    // Fade smoothly near t = 1 and t = 0 to avoid harsh aliasing at boundary
    const edgeFeather = t < 0.04 ? t / 0.04 : 1;
    const plateauFade = 1 - t * t;
    const finalShift = shift * edgeFeather * plateauFade;
    deflectionLUT[i] = finalShift;
    if (Math.abs(finalShift) > maxDeflection) {
      maxDeflection = Math.abs(finalShift);
    }
  }

  const dispCanvas = document.createElement("canvas");
  dispCanvas.width = cw;
  dispCanvas.height = ch;
  const dispCtx = dispCanvas.getContext("2d");

  const specCanvas = document.createElement("canvas");
  specCanvas.width = cw;
  specCanvas.height = ch;
  const specCtx = specCanvas.getContext("2d");

  if (!dispCtx || !specCtx) {
    return { displacementUrl: "", specularUrl: "", maxScale: 0 };
  }

  const dispImg = dispCtx.createImageData(cw, ch);
  const specImg = specCtx.createImageData(cw, ch);
  const dData = dispImg.data;
  const sData = specImg.data;

  // Primary Apple-like top-left studio light + subtle counter-key bottom-right
  const lx1 = -0.62;
  const ly1 = -0.78;
  const lx2 = 0.56;
  const ly2 = 0.83;

  for (let y = 0; y < ch; y++) {
    const py = (y + 0.5) * scaleY - hy;
    for (let x = 0; x < cw; x++) {
      const px = (x + 0.5) * scaleX - hx;
      const idx = (y * cw + x) * 4;

      const { distInside, nx, ny } = roundedRectInwardField(px, py, hx, hy, radius);

      if (distInside <= 0 || distInside >= bezelWidth) {
        // Neutral optical plateau (128, 128) = zero pixel displacement
        dData[idx] = 128;
        dData[idx + 1] = 128;
        dData[idx + 2] = 128;
        dData[idx + 3] = 255;

        sData[idx] = 255;
        sData[idx + 1] = 255;
        sData[idx + 2] = 255;
        sData[idx + 3] = 0;
        continue;
      }

      const t = distInside / bezelWidth;
      const lutF = t * (sampleCount - 1);
      const lut0 = Math.floor(lutF);
      const lut1 = Math.min(sampleCount - 1, lut0 + 1);
      const frac = lutF - lut0;
      const mag = deflectionLUT[lut0] * (1 - frac) + deflectionLUT[lut1] * frac;

      // Normalized displacement in [-1, 1]
      const normMag = clamp(mag / maxDeflection, -1, 1);
      // Convex glass magnifies / pulls inward along the inward normal
      const dx = nx * normMag;
      const dy = ny * normMag;

      dData[idx] = Math.round(128 + dx * 127);
      dData[idx + 1] = Math.round(128 + dy * 127);
      dData[idx + 2] = 128;
      dData[idx + 3] = 255;

      // Specular rim caustic focused tightly near outer edge (t in [0.02, 0.32])
      const rimBand = Math.exp(-Math.pow((t - 0.08) / 0.14, 2));
      // Outward normal is (-nx, -ny)
      const ox = -nx;
      const oy = -ny;
      const dot1 = Math.max(0, ox * lx1 + oy * ly1);
      const dot2 = Math.max(0, ox * lx2 + oy * ly2);
      const spec = (Math.pow(dot1, 2.2) * 0.92 + Math.pow(dot2, 2.8) * 0.38) * rimBand;

      sData[idx] = 255;
      sData[idx + 1] = 255;
      sData[idx + 2] = 255;
      sData[idx + 3] = clamp(Math.round(spec * 235), 0, 255);
    }
  }

  dispCtx.putImageData(dispImg, 0, 0);
  specCtx.putImageData(specImg, 0, 0);

  const result: LiquidGlassMaps = {
    displacementUrl: dispCanvas.toDataURL("image/png"),
    specularUrl: specCanvas.toDataURL("image/png"),
    maxScale: Math.min(maxDeflection, 28),
  };

  if (mapCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = mapCache.keys().next().value;
    if (firstKey !== undefined) {
      mapCache.delete(firstKey);
    }
  }
  mapCache.set(cacheKey, result);

  return result;
}
