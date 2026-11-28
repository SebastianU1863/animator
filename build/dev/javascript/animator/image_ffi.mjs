import { Result$Ok, Result$Error } from "./gleam.mjs";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_PATHS = 3100;
const CHUNK_SIZE = 250;
const ANIMATION_STEPS = 44;
const MONO_INK = "#f0e7d8";
const SUPPORTED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);

const DETAIL_CONFIG = {
  1: {
    resolution: 200,
    spacing: 5.2,
    rdpEdge: 1.0,
    rdpFill: 1.25,
    targetLines: 75,
    levels: 4,
    colorTol: 36,
  },
  2: {
    resolution: 250,
    spacing: 4.1,
    rdpEdge: 0.85,
    rdpFill: 1.05,
    targetLines: 105,
    levels: 5,
    colorTol: 30,
  },
  3: {
    resolution: 300,
    spacing: 3.3,
    rdpEdge: 0.72,
    rdpFill: 0.92,
    targetLines: 145,
    levels: 5,
    colorTol: 26,
  },
  4: {
    resolution: 340,
    spacing: 2.8,
    rdpEdge: 0.62,
    rdpFill: 0.82,
    targetLines: 175,
    levels: 5,
    colorTol: 22,
  },
  5: {
    resolution: 380,
    spacing: 2.4,
    rdpEdge: 0.54,
    rdpFill: 0.75,
    targetLines: 210,
    levels: 5,
    colorTol: 18,
  },
};

function getConfig(detail) {
  const clamped = Math.max(1, Math.min(5, Math.round(detail || 3)));
  return DETAIL_CONFIG[clamped];
}

let latestPreviewId = 0;

export async function generate(inputId, style, colored, detail, onComplete) {
  let result;
  try {
    const traced = await traceInputImage(inputId, style, colored, detail);
    result = Result$Ok(buildGleamProgram(traced));
  } catch (error) {
    result = Result$Error(
      error instanceof Error
        ? `Couldn't trace this image: ${error.message}`
        : "Couldn't trace this image.",
    );
  }
  onComplete(result);
}

export async function preview(
  inputId,
  canvasId,
  style,
  colored,
  detail,
  onComplete,
) {
  const previewId = ++latestPreviewId;
  let result;
  try {
    const traced = await traceInputImage(inputId, style, colored, detail);
    if (previewId !== latestPreviewId) return;
    renderPreviewCanvas(canvasId, traced);
    result = Result$Ok(`${traced.segments.length} lines ready`);
  } catch (error) {
    if (previewId !== latestPreviewId) return;
    clearPreviewCanvas(canvasId);
    result = Result$Error(
      error instanceof Error ? error.message : "Couldn't preview this image.",
    );
  }
  onComplete(result);
}

export function clearPreview(canvasId) {
  latestPreviewId++;
  clearPreviewCanvas(canvasId);
}

function clearPreviewCanvas(canvasId) {
  const canvas = globalThis.document?.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function renderPreviewCanvas(canvasId, traced) {
  const canvas = globalThis.document?.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const size = canvas.width;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#0b0b17";
  ctx.fillRect(0, 0, size, size);

  ctx.setTransform(size / 1000, 0, 0, size / 1000, size / 2, size / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const seg of traced.segments) {
    if (seg.type === "spline") {
      ctx.beginPath();
      const pts = seg.points;
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.lineWidth = seg.thickness;
      ctx.strokeStyle = seg.color;
      ctx.stroke();
    } else {
      const [x1, y1, x2, y2, thickness, color] = seg;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = thickness;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
  }
}

async function traceInputImage(inputId, style, colored, detail) {
  const input = globalThis.document?.getElementById(inputId);
  const file = input?.files?.[0];
  if (!file) {
    throw new Error("Choose an image file first.");
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error("Image files must be 10 MB or smaller.");
  }
  if (file.type && !SUPPORTED_TYPES.has(file.type)) {
    throw new Error("Choose a PNG, JPEG, WebP, or GIF image.");
  }

  const config = getConfig(detail);
  const loaded = await loadResampledImage(file, config.resolution);
  return traceImageData(loaded, style, colored, detail);
}

export function traceImageData(loaded, style, colored, detail) {
  const config = getConfig(detail);
  const isColored = Boolean(colored);
  const segments =
    style === "horizontal"
      ? traceAxisEngraving(loaded, isColored, config, false)
      : style === "vertical"
        ? traceAxisEngraving(loaded, isColored, config, true)
        : traceFlowEngraving(loaded, isColored, config);

  if (segments.length === 0) {
    throw new Error(
      "No clear lines were found. Try increasing Detail or choosing a higher-contrast image.",
    );
  }

  return {
    segments,
    colored: isColored,
    width: loaded.width,
    height: loaded.height,
  };
}

async function loadResampledImage(file, resolution) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const largestSide = Math.max(bitmap.width, bitmap.height);
    if (largestSide < 3) {
      throw new Error("The image is too small to trace.");
    }

    const scale = Math.min(1, resolution / largestSide);
    const width = Math.max(3, Math.round(bitmap.width * scale));
    const height = Math.max(3, Math.round(bitmap.height * scale));
    const canvas = globalThis.document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      throw new Error("Couldn't process the uploaded image.");
    }

    // Inspect transparent images so bright logos don't vanish against white.
    context.clearRect(0, 0, width, height);
    context.drawImage(bitmap, 0, 0, width, height);
    const raw = context.getImageData(0, 0, width, height).data;
    let alphaWeight = 0;
    let lumSum = 0;
    let hasTransparency = false;
    for (let i = 0; i < raw.length; i += 4) {
      const a = raw[i + 3];
      if (a < 250) hasTransparency = true;
      if (a > 16) {
        const lum = 0.299 * raw[i] + 0.587 * raw[i + 1] + 0.114 * raw[i + 2];
        lumSum += lum * a;
        alphaWeight += a;
      }
    }

    const bgColor =
      hasTransparency && alphaWeight > 0 && lumSum / alphaWeight > 210
        ? "#111111"
        : "#ffffff";
    context.fillStyle = bgColor;
    context.fillRect(0, 0, width, height);
    context.drawImage(bitmap, 0, 0, width, height);

    const pixels = context.getImageData(0, 0, width, height).data;
    const n = width * height;
    const r = new Float32Array(n);
    const g = new Float32Array(n);
    const b = new Float32Array(n);
    const gray = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const offset = i * 4;
      r[i] = pixels[offset];
      g[i] = pixels[offset + 1];
      b[i] = pixels[offset + 2];
      gray[i] = 0.299 * r[i] + 0.587 * g[i] + 0.114 * b[i];
    }

    return { width, height, r, g, b, gray };
  } finally {
    if (bitmap) bitmap.close();
  }
}

// ── Shared tone & color helpers ──────────────────────────────────────────────

function boxBlur(src, width, height, radius) {
  const iw = width + 1;
  const integral = new Float64Array(iw * (height + 1));
  for (let y = 1; y <= height; y++) {
    let rowSum = 0;
    for (let x = 1; x <= width; x++) {
      rowSum += src[(y - 1) * width + (x - 1)];
      integral[y * iw + x] = integral[(y - 1) * iw + x] + rowSum;
    }
  }
  const out = new Float32Array(src.length);
  for (let y = 0; y < height; y++) {
    const y0 = Math.max(0, y - radius);
    const y1 = Math.min(height, y + radius + 1);
    for (let x = 0; x < width; x++) {
      const x0 = Math.max(0, x - radius);
      const x1 = Math.min(width, x + radius + 1);
      const area = (x1 - x0) * (y1 - y0);
      out[y * width + x] =
        (integral[y1 * iw + x1] -
          integral[y0 * iw + x1] -
          integral[y1 * iw + x0] +
          integral[y0 * iw + x0]) /
        area;
    }
  }
  return out;
}

function enhanceTone(gray, width, height, colored, gamma) {
  const sorted = Array.from(gray).sort((a, b) => a - b);
  const pLo = sorted[Math.floor(sorted.length * 0.015)];
  const pHi = sorted[Math.floor(sorted.length * 0.985)];
  const span = Math.max(20, pHi - pLo);

  if (colored) {
    const out = new Float32Array(gray.length);
    for (let i = 0; i < gray.length; i++) {
      if (gray[i] < 10) {
        out[i] = 0;
        continue;
      }
      const norm = Math.max(0, Math.min(1, (gray[i] - pLo) / span));
      out[i] = Math.pow(norm, 1.05);
    }
    return out;
  }

  const localRadius = Math.max(5, Math.round(Math.min(width, height) * 0.045));
  const localAvg = boxBlur(gray, width, height, localRadius);
  const out = new Float32Array(gray.length);
  for (let i = 0; i < gray.length; i++) {
    if (gray[i] < 12) {
      out[i] = 0;
      continue;
    }
    const globalNorm = Math.max(0, Math.min(1, (gray[i] - pLo) / span));
    const localDiff = Math.max(
      0,
      Math.min(1, 0.5 + (gray[i] - localAvg[i]) / 85),
    );
    const blended = 0.74 * globalNorm + 0.26 * localDiff;
    out[i] = Math.pow(Math.max(0, Math.min(1, blended)), gamma);
  }
  return out;
}

function toHex(r, g, b) {
  const hex = (v) =>
    Math.max(0, Math.min(255, Math.round(v)))
      .toString(16)
      .padStart(2, "0");
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

// ── Axis-aligned band-averaged engraving (Horizontal & Vertical) ─────────────

function traceAxisEngraving(loaded, colored, config, vertical) {
  const { width, height, r, g, b, gray } = loaded;
  const tone = enhanceTone(gray, width, height, colored, 1.12);
  const worldSize = 880;
  const pixelSize = worldSize / Math.max(width, height);
  const originX = (-width * pixelSize) / 2;
  const originY = (-height * pixelSize) / 2;

  const majorSize = vertical ? width : height;
  const minorSize = vertical ? height : width;

  let numLines = Math.min(majorSize, config.targetLines);
  let levels = config.levels;
  let colorTol = config.colorTol;

  for (let attempt = 0; attempt < 14; attempt++) {
    const lineSpacing = majorSize / numLines;
    const maxThick = Math.max(3, Math.round(lineSpacing * pixelSize * 0.96));
    const segs = [];

    for (let band = 0; band < numLines; band++) {
      const bandStart = Math.floor(band * lineSpacing);
      const bandEnd = Math.max(
        bandStart + 1,
        Math.min(majorSize, Math.floor((band + 1) * lineSpacing)),
      );
      const bandCount = bandEnd - bandStart;
      const majorOrigin = vertical ? originX : originY;
      const minorOrigin = vertical ? originY : originX;
      const wMajor = Math.round(majorOrigin + ((bandStart + bandEnd) * 0.5) * pixelSize);

      const qLine = new Uint8Array(minorSize);
      const rLine = new Float32Array(minorSize);
      const gLine = new Float32Array(minorSize);
      const bLine = new Float32Array(minorSize);

      for (let u = 0; u < minorSize; u++) {
        let tSum = 0;
        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        for (let m = bandStart; m < bandEnd; m++) {
          const idx = vertical ? u * width + m : m * width + u;
          tSum += tone[idx];
          rSum += r[idx];
          gSum += g[idx];
          bSum += b[idx];
        }
        const v = tSum / bandCount;
        rLine[u] = rSum / bandCount;
        gLine[u] = gSum / bandCount;
        bLine[u] = bSum / bandCount;
        const q = colored
          ? v < 0.04
            ? 0
            : Math.max(1, Math.min(levels, Math.ceil(v * levels)))
          : Math.min(levels, Math.floor(v * (levels + 0.35)));
        qLine[u] = q <= 0 ? 0 : q;
      }

      for (let u = 1; u < minorSize - 1; u++) {
        if (qLine[u - 1] === qLine[u + 1] && qLine[u] !== qLine[u - 1]) {
          qLine[u] = qLine[u - 1];
        }
      }

      const emit = (uStart, uEnd, thick, color) => {
        const w1 = Math.round(minorOrigin + uStart * pixelSize);
        const w2 = Math.round(minorOrigin + uEnd * pixelSize);
        if (w1 === w2) return;
        if (vertical) segs.push([wMajor, w1, wMajor, w2, thick, color]);
        else segs.push([w1, wMajor, w2, wMajor, thick, color]);
      };

      if (!colored) {
        let runStart = 0;
        let runQ = qLine[0];
        for (let u = 1; u <= minorSize; u++) {
          const q = u < minorSize ? qLine[u] : 255;
          if (q !== runQ) {
            if (runQ > 0) {
              const thick = Math.max(1, Math.round((runQ / levels) * maxThick));
              emit(runStart, u, thick, MONO_INK);
            }
            runStart = u;
            runQ = q;
          }
        }
      } else {
        let runStart = 0;
        let runQ = qLine[0];
        let sumR = rLine[0];
        let sumG = gLine[0];
        let sumB = bLine[0];
        let count = 1;

        for (let u = 1; u <= minorSize; u++) {
          let same = false;
          if (u < minorSize && qLine[u] === runQ) {
            if (runQ === 0) {
              same = true;
            } else {
              const avgR = sumR / count;
              const avgG = sumG / count;
              const avgB = sumB / count;
              if (
                Math.abs(rLine[u] - avgR) <= colorTol &&
                Math.abs(gLine[u] - avgG) <= colorTol &&
                Math.abs(bLine[u] - avgB) <= colorTol
              ) {
                same = true;
              }
            }
          }

          if (same) {
            sumR += rLine[u];
            sumG += gLine[u];
            sumB += bLine[u];
            count++;
          } else {
            if (runQ > 0) {
              const frac = 0.28 + 0.72 * (runQ / levels);
              const thick = Math.max(1, Math.round(frac * maxThick));
              emit(
                runStart,
                u,
                thick,
                toHex(sumR / count, sumG / count, sumB / count),
              );
            }
            if (u < minorSize) {
              runStart = u;
              runQ = qLine[u];
              sumR = rLine[u];
              sumG = gLine[u];
              sumB = bLine[u];
              count = 1;
            }
          }
        }
      }
    }

    if (segs.length <= MAX_PATHS) {
      return segs;
    }
    if (colored && colorTol < 54 && attempt % 2 === 0) {
      colorTol += 8;
    } else if (levels > 3 && attempt % 3 === 1) {
      levels -= 1;
    } else {
      numLines = Math.max(40, Math.floor(numLines * 0.87));
    }
  }

  return [];
}

// ── Multi-angle flow-field streamline drawing ────────────────────────────────

function computeTensorAndFlow(r, g, b, width, height) {
  const n = width * height;
  const gxx = new Float32Array(n);
  const gyy = new Float32Array(n);
  const gxy = new Float32Array(n);
  const mag = new Float32Array(n);
  const dir = new Uint8Array(n);
  const norm = 1 / (4 * Math.sqrt(3));

  for (let y = 0; y < height; y++) {
    const ym = (y > 0 ? y - 1 : 0) * width;
    const y0 = y * width;
    const yp = (y + 1 < height ? y + 1 : height - 1) * width;
    for (let x = 0; x < width; x++) {
      const xm = x > 0 ? x - 1 : 0;
      const xp = x + 1 < width ? x + 1 : width - 1;

      const gxR =
        r[ym + xp] - r[ym + xm] + 2 * (r[y0 + xp] - r[y0 + xm]) + r[yp + xp] - r[yp + xm];
      const gyR =
        r[yp + xm] - r[ym + xm] + 2 * (r[yp + x] - r[ym + x]) + r[yp + xp] - r[ym + xp];
      const gxG =
        g[ym + xp] - g[ym + xm] + 2 * (g[y0 + xp] - g[y0 + xm]) + g[yp + xp] - g[yp + xm];
      const gyG =
        g[yp + xm] - g[ym + xm] + 2 * (g[yp + x] - g[ym + x]) + g[yp + xp] - g[ym + xp];
      const gxB =
        b[ym + xp] - b[ym + xm] + 2 * (b[y0 + xp] - b[y0 + xm]) + b[yp + xp] - b[yp + xm];
      const gyB =
        b[yp + xm] - b[ym + xm] + 2 * (b[yp + x] - b[ym + x]) + b[yp + xp] - b[ym + xp];

      const xx = gxR * gxR + gxG * gxG + gxB * gxB;
      const yy = gyR * gyR + gyG * gyG + gyB * gyB;
      const xy = gxR * gyR + gxG * gyG + gxB * gyB;
      const idx = y0 + x;
      gxx[idx] = xx;
      gyy[idx] = yy;
      gxy[idx] = xy;

      const disc = Math.hypot(xx - yy, 2 * xy);
      const strength = Math.sqrt(0.5 * (xx + yy + disc)) * norm;
      mag[idx] = strength;
      if (strength > 0) {
        const angle =
          ((0.5 * Math.atan2(2 * xy, xx - yy) * 180) / Math.PI + 180) % 180;
        if (angle < 22.5 || angle >= 157.5) dir[idx] = 0;
        else if (angle < 67.5) dir[idx] = 1;
        else if (angle < 112.5) dir[idx] = 2;
        else dir[idx] = 3;
      }
    }
  }

  const nms = new Float32Array(n);
  for (let y = 1; y < height - 1; y++) {
    const row = y * width;
    for (let x = 1; x < width - 1; x++) {
      const idx = row + x;
      const m = mag[idx];
      if (m <= 8) continue;
      let n1 = 0;
      let n2 = 0;
      switch (dir[idx]) {
        case 0:
          n1 = mag[idx - 1];
          n2 = mag[idx + 1];
          break;
        case 1:
          n1 = mag[idx - width - 1];
          n2 = mag[idx + width + 1];
          break;
        case 2:
          n1 = mag[idx - width];
          n2 = mag[idx + width];
          break;
        default:
          n1 = mag[idx - width + 1];
          n2 = mag[idx + width - 1];
          break;
      }
      if (m >= n1 && m > n2) nms[idx] = m;
    }
  }

  const sxx = boxBlur(gxx, width, height, 4);
  const syy = boxBlur(gyy, width, height, 4);
  const sxy = boxBlur(gxy, width, height, 4);

  const tx = new Float32Array(n);
  const ty = new Float32Array(n);
  const defX = Math.SQRT1_2;
  const defY = -Math.SQRT1_2;

  for (let i = 0; i < n; i++) {
    const xx = sxx[i];
    const yy = syy[i];
    const xy = sxy[i];
    const disc = Math.hypot(xx - yy, 2 * xy);
    const eig = Math.sqrt(0.5 * (xx + yy + disc)) * norm;
    const tangAngle = 0.5 * Math.atan2(2 * xy, xx - yy) + Math.PI / 2;
    let vx = Math.cos(tangAngle);
    let vy = Math.sin(tangAngle);
    const weight = Math.max(0, Math.min(1, (eig - 2.5) / 9));
    if (vx * defX + vy * defY < 0 && weight < 0.5) {
      vx = -vx;
      vy = -vy;
    }
    const bx = weight * vx + (1 - weight) * defX;
    const by = weight * vy + (1 - weight) * defY;
    const len = Math.hypot(bx, by) || 1;
    tx[i] = bx / len;
    ty[i] = by / len;
  }

  return { tx, ty, nms };
}

function makeGrid(width, height) {
  const scaleGrid = 2;
  const gw = width * scaleGrid;
  const gh = height * scaleGrid;
  const occupied = new Uint8Array(gw * gh);
  return {
    isOccupied(x, y, rad) {
      const gx0 = Math.max(0, Math.floor((x - rad) * scaleGrid));
      const gx1 = Math.min(gw - 1, Math.floor((x + rad) * scaleGrid));
      const gy0 = Math.max(0, Math.floor((y - rad) * scaleGrid));
      const gy1 = Math.min(gh - 1, Math.floor((y + rad) * scaleGrid));
      for (let gy = gy0; gy <= gy1; gy++) {
        const row = gy * gw;
        for (let gx = gx0; gx <= gx1; gx++) {
          if (occupied[row + gx]) return true;
        }
      }
      return false;
    },
    stamp(points, rad) {
      const r2 = rad * rad;
      for (const p of points) {
        const gx0 = Math.max(0, Math.floor((p.x - rad) * scaleGrid));
        const gx1 = Math.min(gw - 1, Math.floor((p.x + rad) * scaleGrid));
        const gy0 = Math.max(0, Math.floor((p.y - rad) * scaleGrid));
        const gy1 = Math.min(gh - 1, Math.floor((p.y + rad) * scaleGrid));
        for (let gy = gy0; gy <= gy1; gy++) {
          const dy = gy / scaleGrid - p.y;
          const row = gy * gw;
          for (let gx = gx0; gx <= gx1; gx++) {
            const dx = gx / scaleGrid - p.x;
            if (dx * dx + dy * dy <= r2) occupied[row + gx] = 1;
          }
        }
      }
    },
  };
}

function deterministicShuffle(arr) {
  let state = 133742;
  for (let i = arr.length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
}

function traceFlowEngraving(loaded, colored, config) {
  const { width, height, r, g, b, gray } = loaded;
  const tone = enhanceTone(gray, width, height, colored, 1.3);
  const { tx, ty, nms } = computeTensorAndFlow(r, g, b, width, height);

  const worldSize = 880;
  const pixelSize = worldSize / Math.max(width, height);
  const originX = (-width * pixelSize) / 2;
  const originY = (-height * pixelSize) / 2;

  function sampleDir(x, y, prevDx, prevDy) {
    const ix = Math.max(0, Math.min(width - 1, Math.round(x)));
    const iy = Math.max(0, Math.min(height - 1, Math.round(y)));
    const idx = iy * width + ix;
    let dx = tx[idx];
    let dy = ty[idx];
    if (prevDx * dx + prevDy * dy < 0) {
      dx = -dx;
      dy = -dy;
    }
    return [dx, dy];
  }

  function traceStreamline(
    grid,
    sx,
    sy,
    stopRad,
    maxSteps,
    colorTol,
    minTone,
    isEdge,
  ) {
    const idx0 = Math.round(sy) * width + Math.round(sx);
    if (!isEdge && tone[idx0] < minTone) return null;
    const r0 = r[idx0];
    const g0 = g[idx0];
    const b0 = b[idx0];

    function walk(sign) {
      const pts = [];
      let cx = sx;
      let cy = sy;
      let dx = sign * tx[idx0];
      let dy = sign * ty[idx0];

      for (let s = 0; s < maxSteps; s++) {
        let nx = cx + dx;
        let ny = cy + dy;
        if (nx < 0 || nx >= width - 1 || ny < 0 || ny >= height - 1) break;

        if (isEdge) {
          const px = -dy;
          const py = dx;
          let bestX = nx;
          let bestY = ny;
          let bestNms = nms[Math.round(ny) * width + Math.round(nx)];
          for (const off of [-1, 1]) {
            const txp = nx + px * off;
            const typ = ny + py * off;
            if (txp >= 1 && txp < width - 1 && typ >= 1 && typ < height - 1) {
              const v = nms[Math.round(typ) * width + Math.round(txp)];
              if (v > bestNms) {
                bestNms = v;
                bestX = nx + px * off * 0.5;
                bestY = ny + py * off * 0.5;
              }
            }
          }
          nx = bestX;
          ny = bestY;
        }

        const ix = Math.round(nx);
        const iy = Math.round(ny);
        const nIdx = iy * width + ix;
        if (!isEdge && tone[nIdx] < minTone) break;
        if (
          isEdge &&
          nms[nIdx] < 4 &&
          Math.abs(r[nIdx] - r0) +
            Math.abs(g[nIdx] - g0) +
            Math.abs(b[nIdx] - b0) >
            90
        ) {
          break;
        }
        if (
          !isEdge &&
          (Math.abs(r[nIdx] - r0) > colorTol ||
            Math.abs(g[nIdx] - g0) > colorTol ||
            Math.abs(b[nIdx] - b0) > colorTol)
        ) {
          break;
        }
        if (s > 1 && grid.isOccupied(nx, ny, stopRad)) break;

        const [ndx, ndy] = sampleDir(nx, ny, dx, dy);
        if (ndx * dx + ndy * dy < 0.35) break;
        dx = ndx;
        dy = ndy;
        cx = nx;
        cy = ny;
        pts.push({ x: cx, y: cy });
      }
      return pts;
    }

    const back = walk(-1);
    const fwd = walk(1);
    const full = back.reverse().concat([{ x: sx, y: sy }], fwd);
    if (full.length < 3) return null;
    return full;
  }

  const edgeGrid = makeGrid(width, height);
  const edgeSeeds = [];
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const m = nms[y * width + x];
      if (m >= 12) edgeSeeds.push({ x, y, m });
    }
  }
  edgeSeeds.sort((a, b) => b.m - a.m);

  const strokes = [];
  const edgeBudget = Math.floor(MAX_PATHS * 0.38);
  const baseSpacing = colored ? config.spacing * 0.92 : config.spacing;
  const edgeRad = Math.max(1.3, baseSpacing * 0.48);

  for (const seed of edgeSeeds) {
    if (strokes.length >= edgeBudget) break;
    if (edgeGrid.isOccupied(seed.x, seed.y, edgeRad)) continue;
    const pts = traceStreamline(
      edgeGrid,
      seed.x,
      seed.y,
      edgeRad * 0.85,
      180,
      60,
      0,
      true,
    );
    if (!pts) continue;
    edgeGrid.stamp(pts, edgeRad);

    const simplified = simplifyOpenContour(pts, config.rdpEdge);
    if (simplified.length < 2) continue;

    if (!colored && simplified.length >= 3) {
      const splinePts = [];
      for (const p of simplified) {
        const wx = Math.round(originX + (p.x + 0.5) * pixelSize);
        const wy = Math.round(originY + (p.y + 0.5) * pixelSize);
        const last = splinePts[splinePts.length - 1];
        if (!last || last[0] !== wx || last[1] !== wy) {
          splinePts.push([wx, wy]);
        }
      }
      if (splinePts.length >= 3) {
        strokes.push({
          type: "spline",
          points: splinePts,
          thickness: Math.max(2, Math.round(pixelSize * 0.58)),
          color: MONO_INK,
        });
        continue;
      }
    }

    for (let i = 0; i + 1 < simplified.length; i++) {
      const a = simplified[i];
      const c = simplified[i + 1];
      const mx = Math.max(0, Math.min(width - 1, Math.round((a.x + c.x) * 0.5)));
      const my = Math.max(0, Math.min(height - 1, Math.round((a.y + c.y) * 0.5)));
      const mIdx = my * width + mx;
      const wx1 = Math.round(originX + (a.x + 0.5) * pixelSize);
      const wy1 = Math.round(originY + (a.y + 0.5) * pixelSize);
      const wx2 = Math.round(originX + (c.x + 0.5) * pixelSize);
      const wy2 = Math.round(originY + (c.y + 0.5) * pixelSize);
      if (wx1 !== wx2 || wy1 !== wy2) {
        const col = colored ? toHex(r[mIdx], g[mIdx], b[mIdx]) : MONO_INK;
        strokes.push([
          wx1,
          wy1,
          wx2,
          wy2,
          Math.max(2, Math.round(pixelSize * 0.58)),
          col,
        ]);
      }
    }
  }

  const minTone = colored ? 0.04 : 0.07;
  const fillBudget = MAX_PATHS - strokes.length;

  for (
    let spacing = baseSpacing;
    spacing <= baseSpacing * 2.5;
    spacing *= 1.22
  ) {
    const fillGrid = makeGrid(width, height);
    const fillSeeds = [];
    const stepGrid = Math.max(1, Math.round(spacing * 0.55));
    for (let y = 1; y < height - 1; y += stepGrid) {
      for (let x = 1; x < width - 1; x += stepGrid) {
        if (tone[y * width + x] >= minTone) fillSeeds.push({ x, y });
      }
    }
    deterministicShuffle(fillSeeds);

    const fillStrokes = [];
    let exceeded = false;

    for (const seed of fillSeeds) {
      if (fillStrokes.length >= fillBudget) {
        exceeded = true;
        break;
      }
      const t0 = tone[seed.y * width + seed.x];
      const localSpace = colored
        ? spacing * 0.85
        : spacing * (1.75 - 1.15 * t0);

      if (fillGrid.isOccupied(seed.x, seed.y, localSpace * 0.5)) continue;
      const pts = traceStreamline(
        fillGrid,
        seed.x,
        seed.y,
        localSpace * 0.42,
        80,
        32,
        minTone,
        false,
      );
      if (!pts) continue;
      fillGrid.stamp(pts, localSpace * 0.46);

      const simplified = simplifyOpenContour(pts, config.rdpFill);
      if (simplified.length < 2) continue;

      for (let i = 0; i + 1 < simplified.length; i++) {
        const a = simplified[i];
        const c = simplified[i + 1];
        const mx = Math.max(0, Math.min(width - 1, Math.round((a.x + c.x) * 0.5)));
        const my = Math.max(0, Math.min(height - 1, Math.round((a.y + c.y) * 0.5)));
        const mIdx = my * width + mx;
        const mt = tone[mIdx];
        const maxThick = Math.max(
          2,
          Math.round(spacing * pixelSize * (colored ? 1.05 : 0.9)),
        );
        const thick = colored
          ? Math.max(2, Math.round((0.52 + 0.48 * mt) * maxThick))
          : Math.max(1, Math.round(Math.pow(mt, 1.15) * maxThick));
        const wx1 = Math.round(originX + (a.x + 0.5) * pixelSize);
        const wy1 = Math.round(originY + (a.y + 0.5) * pixelSize);
        const wx2 = Math.round(originX + (c.x + 0.5) * pixelSize);
        const wy2 = Math.round(originY + (c.y + 0.5) * pixelSize);
        if (wx1 !== wx2 || wy1 !== wy2) {
          const col = colored ? toHex(r[mIdx], g[mIdx], b[mIdx]) : MONO_INK;
          fillStrokes.push([wx1, wy1, wx2, wy2, thick, col]);
        }
      }
    }

    if (!exceeded || spacing * 1.22 > baseSpacing * 2.5) {
      return strokes.concat(fillStrokes.slice(0, fillBudget));
    }
  }

  return strokes;
}

function simplifyOpenContour(points, tolerance) {
  if (points.length < 3) return points;

  const keep = new Uint8Array(points.length);
  const stack = [[0, points.length - 1]];
  keep[0] = 1;
  keep[points.length - 1] = 1;

  while (stack.length > 0) {
    const [start, end] = stack.pop();
    let farthest = -1;
    let farthestDistance = tolerance;
    for (let i = start + 1; i < end; i++) {
      const distance = distanceToSegment(points[i], points[start], points[end]);
      if (distance > farthestDistance) {
        farthest = i;
        farthestDistance = distance;
      }
    }

    if (farthest !== -1) {
      keep[farthest] = 1;
      stack.push([start, farthest], [farthest, end]);
    }
  }

  return points.filter((_, index) => keep[index] === 1);
}

function distanceToSegment(point, start, end) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) {
    return Math.hypot(point.x - start.x, point.y - start.y);
  }

  const projection = Math.max(
    0,
    Math.min(
      1,
      ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared,
    ),
  );
  return Math.hypot(
    point.x - (start.x + projection * dx),
    point.y - (start.y + projection * dy),
  );
}

export function buildGleamProgram(traced) {
  const segments = traced.segments;
  const total = segments.length;

  const pathLines = segments.map((seg, index) => {
    const startTime = Math.floor((index * ANIMATION_STEPS) / total);
    if (seg.type === "spline") {
      const pts = seg.points
        .map(([x, y]) => `Point(${x}, ${y})`)
        .join(", ");
      const colorNote = traced.colored ? ` // ${seg.color}` : "";
      const endTime = startTime + Math.max(2, Math.min(8, seg.points.length));
      return `    Path(Spline([${pts}]), ${startTime}, ${endTime}, ${seg.thickness}),${colorNote}`;
    }
    const [x1, y1, x2, y2, thickness, color] = seg;
    const colorNote = traced.colored ? ` // ${color}` : "";
    return `    Path(Line(Point(${x1}, ${y1}), Point(${x2}, ${y2})), ${startTime}, ${startTime + 2}, ${thickness}),${colorNote}`;
  });

  if (pathLines.length <= CHUNK_SIZE) {
    return `fn animator_image_outline() -> List(Path) {
  [
${pathLines.join("\n")}
  ]
}

fn draw() -> List(Path) {
  animator_image_outline()
}
`;
  }

  const chunkFunctions = [];
  const chunkCalls = [];
  for (
    let start = 0, part = 1;
    start < pathLines.length;
    start += CHUNK_SIZE, part++
  ) {
    const slice = pathLines.slice(start, start + CHUNK_SIZE);
    const fnName = `animator_image_part_${part}`;
    chunkCalls.push(`    ${fnName}(),`);
    chunkFunctions.push(`fn ${fnName}() -> List(Path) {
  [
${slice.join("\n")}
  ]
}`);
  }

  return `fn animator_image_outline() -> List(Path) {
  list.flatten([
${chunkCalls.join("\n")}
  ])
}

${chunkFunctions.join("\n\n")}

fn draw() -> List(Path) {
  animator_image_outline()
}
`;
}
