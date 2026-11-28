import { Result$Ok, Result$Error } from "./gleam.mjs";

const CURVE_COLORS = ["#89ddff", "#f78c6c", "#c3e88d", "#c792ea", "#ffcb6b"];
const SAMPLE_COUNT = 260;
const WORLD_HALF = 460;

function computeRange(xRange) {
  const xr = Math.max(2, Math.min(40, Number(xRange) || 10));
  return { xMin: -xr, xMax: xr, yMin: -xr, yMax: xr, xr, yr: xr };
}

function niceStep(halfRange) {
  if (halfRange <= 12) return 1;
  if (halfRange <= 24) return 2;
  return 5;
}

function labelStep(halfRange) {
  if (halfRange <= 6) return 1;
  if (halfRange <= 14) return 2;
  if (halfRange <= 28) return 4;
  return 5;
}

function splitEquations(source) {
  return source
    .split(/[;\n]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

function compileEquations(source, xRange) {
  if (source.length > 800) {
    throw new Error("Equation input is too long (maximum 800 characters).");
  }
  const parts = splitEquations(source);
  if (parts.length === 0) {
    return { curves: [], range: computeRange(xRange), empty: true };
  }
  if (parts.length > 5) {
    throw new Error("Plot up to 5 equations at a time (separated by ';').");
  }

  const range = computeRange(xRange);
  const scaleX = WORLD_HALF / range.xr;
  const scaleY = WORLD_HALF / range.yr;

  const curves = parts.map((raw, curveIdx) => {
    const expression = raw.replace(/^(?:y|f\s*\(\s*x\s*\))\s*=\s*/i, "").trim();
    if (!expression) {
      throw new Error("Enter an equation such as y = sin(x).");
    }
    const syntax = parse(expression);
    const samples = [];
    for (let i = 0; i <= SAMPLE_COUNT; i++) {
      const x = range.xMin + (range.xMax - range.xMin) * (i / SAMPLE_COUNT);
      const y = evaluate(syntax, x);
      if (Number.isFinite(y) && Math.abs(y) <= range.yr * 1.15) {
        samples.push({
          x,
          y,
          wx: Math.round(x * scaleX),
          wy: Math.round(-y * scaleY),
        });
      } else {
        samples.push(null);
      }
    }

    const branches = [];
    let currentBranch = [];
    let prevSample = null;
    for (let i = 0; i <= SAMPLE_COUNT; i++) {
      const cur = samples[i];
      if (!cur) {
        if (currentBranch.length >= 2) branches.push(currentBranch);
        currentBranch = [];
      } else if (prevSample && Math.abs(cur.y - prevSample.y) > range.yr * 1.1) {
        if (currentBranch.length >= 2) branches.push(currentBranch);
        currentBranch = [{ ...cur, index: i }];
      } else {
        currentBranch.push({ ...cur, index: i });
      }
      prevSample = cur;
    }
    if (currentBranch.length >= 2) branches.push(currentBranch);

    const segments = [];
    for (let i = 0; i < SAMPLE_COUNT; i++) {
      const a = samples[i];
      const b = samples[i + 1];
      if (!a || !b) continue;
      // Skip large vertical jumps across asymptotes (e.g. tan(x), 1/x)
      if (Math.abs(b.y - a.y) > range.yr * 1.1) continue;
      segments.push({ a, b, index: i });
    }

    if (segments.length === 0) {
      throw new Error(
        `No visible points for "${raw}" in [-${range.xr}, ${range.xr}].`,
      );
    }

    return {
      raw,
      color: CURVE_COLORS[curveIdx % CURVE_COLORS.length],
      segments,
      branches,
    };
  });

  return { curves, range, empty: false };
}

function fitBranchCurves(branch) {
  const out = [];

  function slopeAt(i) {
    const a = branch[Math.max(0, i - 1)];
    const b = branch[Math.min(branch.length - 1, i + 1)];
    const dx = b.wx - a.wx;
    if (Math.abs(dx) < 1e-6) return 0;
    return (b.wy - a.wy) / dx;
  }

  function pt(x, y) {
    return `Point(${Math.round(x)}, ${Math.round(y)})`;
  }

  function fitSpan(a, b, depth) {
    const p0 = branch[a];
    const p3 = branch[b];
    if (b - a <= 1) {
      out.push({
        expr: `Line(${pt(p0.wx, p0.wy)}, ${pt(p3.wx, p3.wy)})`,
        startIdx: p0.index,
        endIdx: p3.index,
      });
      return;
    }

    // 1. Try a single Line(p0, p3)
    const ldx = p3.wx - p0.wx;
    const ldy = p3.wy - p0.wy;
    const lineLen = Math.hypot(ldx, ldy) || 1;
    let maxLineErr = 0;
    for (let i = a + 1; i < b; i++) {
      const pi = branch[i];
      const err = Math.abs((pi.wx - p0.wx) * ldy - (pi.wy - p0.wy) * ldx) / lineLen;
      if (err > maxLineErr) maxLineErr = err;
    }
    if (maxLineErr <= 1.5) {
      out.push({
        expr: `Line(${pt(p0.wx, p0.wy)}, ${pt(p3.wx, p3.wy)})`,
        startIdx: p0.index,
        endIdx: p3.index,
      });
      return;
    }

    // 2. Try a quadratic Curve(p0, ctrl, p3) when a single parabola fits cleanly
    const midIdx = Math.floor((a + b) / 2);
    const pMid = branch[midIdx];
    const tMid = (midIdx - a) / (b - a);
    const denom = 2 * tMid * (1 - tMid);
    const qx = Math.round((p0.wx + p3.wx) * 0.5);
    const qy = Math.round(
      denom > 0.1
        ? (pMid.wy - (1 - tMid) * (1 - tMid) * p0.wy - tMid * tMid * p3.wy) / denom
        : (p0.wy + p3.wy) * 0.5,
    );
    if (Math.abs(qy) <= 1800) {
      let maxQuadErr = 0;
      for (let i = a + 1; i < b; i++) {
        const t = (i - a) / (b - a);
        const u = 1 - t;
        const ex = u * u * p0.wx + 2 * u * t * qx + t * t * p3.wx;
        const ey = u * u * p0.wy + 2 * u * t * qy + t * t * p3.wy;
        const err = Math.hypot(branch[i].wx - ex, branch[i].wy - ey);
        if (err > maxQuadErr) maxQuadErr = err;
      }
      if (maxQuadErr <= 2.0) {
        out.push({
          expr: `Curve(${pt(p0.wx, p0.wy)}, ${pt(qx, qy)}, ${pt(p3.wx, p3.wy)})`,
          startIdx: p0.index,
          endIdx: p3.index,
        });
        return;
      }
    }

    // 3. Fit a tangent-continuous Cubic(p0, p1, p2, p3)
    const spanX = p3.wx - p0.wx;
    const dx = spanX / 3;
    const m0 = slopeAt(a);
    const m1 = slopeAt(b);
    const c1x = Math.round(p0.wx + dx);
    const c1y = Math.round(Math.max(-1800, Math.min(1800, p0.wy + m0 * dx)));
    const c2x = Math.round(p3.wx - dx);
    const c2y = Math.round(Math.max(-1800, Math.min(1800, p3.wy - m1 * dx)));

    let maxCubicErr = 0;
    let splitAt = midIdx;
    for (let i = a + 1; i < b; i++) {
      const t = (i - a) / (b - a);
      const u = 1 - t;
      const u2 = u * u;
      const t2 = t * t;
      const ex =
        u2 * u * p0.wx +
        3 * u2 * t * c1x +
        3 * u * t2 * c2x +
        t2 * t * p3.wx;
      const ey =
        u2 * u * p0.wy +
        3 * u2 * t * c1y +
        3 * u * t2 * c2y +
        t2 * t * p3.wy;
      const err = Math.hypot(branch[i].wx - ex, branch[i].wy - ey);
      if (err > maxCubicErr) {
        maxCubicErr = err;
        splitAt = i;
      }
    }

    if (maxCubicErr <= 2.2 || b - a <= 4 || depth >= 7) {
      out.push({
        expr: `Cubic(${pt(p0.wx, p0.wy)}, ${pt(c1x, c1y)}, ${pt(c2x, c2y)}, ${pt(p3.wx, p3.wy)})`,
        startIdx: p0.index,
        endIdx: p3.index,
      });
      return;
    }

    const safeSplit = Math.max(a + 2, Math.min(b - 2, splitAt));
    fitSpan(a, safeSplit, depth + 1);
    fitSpan(safeSplit, b, depth + 1);
  }

  fitSpan(0, branch.length - 1, 0);
  return out;
}

const GLYPH_SEGMENTS = {
  "0": [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]],
  "1": [[0.2, 0.2, 0.5, 0], [0.5, 0, 0.5, 1], [0.2, 1, 0.8, 1]],
  "2": [[0, 0, 1, 0], [1, 0, 1, 0.5], [1, 0.5, 0, 0.5], [0, 0.5, 0, 1], [0, 1, 1, 1]],
  "3": [[0, 0, 1, 0], [1, 0, 1, 1], [0, 0.5, 1, 0.5], [0, 1, 1, 1]],
  "4": [[0, 0, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0, 1, 1]],
  "5": [[1, 0, 0, 0], [0, 0, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 1], [1, 1, 0, 1]],
  "6": [[1, 0, 0, 0], [0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.5], [1, 0.5, 0, 0.5]],
  "7": [[0, 0, 1, 0], [1, 0, 0.4, 1]],
  "8": [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0], [0, 0.5, 1, 0.5]],
  "9": [[1, 1, 1, 0], [1, 0, 0, 0], [0, 0, 0, 0.5], [0, 0.5, 1, 0.5], [0, 1, 1, 1]],
  "-": [[0.15, 0.5, 0.85, 0.5]],
  ".": [[0.45, 0.85, 0.55, 1]],
};

function pushLabelPaths(out, text, centerX, topY, digitW, digitH, alignRight) {
  const gap = 4;
  const totalW = text.length * digitW + (text.length - 1) * gap;
  const startX = alignRight ? centerX - totalW : centerX - totalW / 2;
  for (let idx = 0; idx < text.length; idx++) {
    const segs = GLYPH_SEGMENTS[text[idx]];
    if (!segs) continue;
    const ox = startX + idx * (digitW + gap);
    for (const [x1, y1, x2, y2] of segs) {
      const px1 = Math.round(ox + x1 * digitW);
      const py1 = Math.round(topY + y1 * digitH);
      const px2 = Math.round(ox + x2 * digitW);
      const py2 = Math.round(topY + y2 * digitH);
      out.push(
        `    Path(Line(Point(${px1}, ${py1}), Point(${px2}, ${py2})), 0, 0, 2), // #8a9bb5`,
      );
    }
  }
}

export function generate(source, xRange) {
  try {
    const { curves, range, empty } = compileEquations(source, xRange);
    if (empty) {
      throw new Error("Enter an equation such as y = sin(x).");
    }

    const scaleX = WORLD_HALF / range.xr;
    const scaleY = WORLD_HALF / range.yr;
    const step = niceStep(range.xr);
    const lStep = labelStep(range.xr);
    const stepWorld = Math.round(step * scaleX);
    const limitWorld = Math.min(460, Math.floor(range.xr / step) * stepWorld);

    const labelPaths = [];
    for (let x = -Math.floor(range.xr / step) * step; x <= range.xr; x += step) {
      if (Math.abs(x) < 1e-6) continue;
      const wx = Math.round(x * scaleX);
      if (Math.abs(wx) > 445) continue;
      const isMajor = Math.abs(Math.round(x / lStep) * lStep - x) < 1e-6;
      if (isMajor) {
        labelPaths.push(
          `    Path(Line(Point(${wx}, -10), Point(${wx}, 10)), 0, 0, 3),`,
        );
        pushLabelPaths(labelPaths, formatTick(x), wx, 18, 8, 13, false);
      }
    }
    for (let y = -Math.floor(range.yr / step) * step; y <= range.yr; y += step) {
      if (Math.abs(y) < 1e-6) continue;
      const wy = Math.round(-y * scaleY);
      if (Math.abs(wy) > 445) continue;
      const isMajor = Math.abs(Math.round(y / lStep) * lStep - y) < 1e-6;
      if (isMajor) {
        labelPaths.push(
          `    Path(Line(Point(-10, ${wy}), Point(10, ${wy})), 0, 0, 3),`,
        );
        pushLabelPaths(labelPaths, formatTick(y), -16, wy - 6, 8, 13, true);
      }
    }

    const graphPaths = [];
    for (const curve of curves) {
      for (const branch of curve.branches) {
        const fitted = fitBranchCurves(branch);
        for (const piece of fitted) {
          const startTime = Math.floor((piece.startIdx * 36) / SAMPLE_COUNT);
          const endTime = Math.max(
            startTime + 2,
            Math.floor((piece.endIdx * 36) / SAMPLE_COUNT) + 2,
          );
          graphPaths.push(
            `    Path(${piece.expr}, ${startTime}, ${endTime}, 2), // ${curve.color}`,
          );
        }
      }
    }

    return Result$Ok(
      `fn draw() -> List(Path) {
  list.append(equation_coordinate_system(), [
${graphPaths.join("\n")}
  ])
}

fn equation_coordinate_system() -> List(Path) {
  list.flatten([
    equation_axes(),
    equation_grid(-${limitWorld}, ${limitWorld}, ${stepWorld}),
    equation_labels(),
  ])
}

fn equation_axes() -> List(Path) {
  [
    Path(Line(Point(-490, 0), Point(490, 0)), 0, 0, 3),
    Path(Line(Point(476, -10), Point(490, 0)), 0, 0, 3),
    Path(Line(Point(476, 10), Point(490, 0)), 0, 0, 3),
    Path(Line(Point(0, 490), Point(0, -490)), 0, 0, 3),
    Path(Line(Point(-10, -476), Point(0, -490)), 0, 0, 3),
    Path(Line(Point(10, -476), Point(0, -490)), 0, 0, 3),
  ]
}

fn equation_grid(pos: Int, limit: Int, step: Int) -> List(Path) {
  case pos > limit {
    True -> []
    False ->
      case pos == 0 {
        True -> equation_grid(pos + step, limit, step)
        False -> [
          Path(Line(Point(pos, -490), Point(pos, 490)), 0, 0, 1),
          Path(Line(Point(pos, -5), Point(pos, 5)), 0, 0, 3),
          Path(Line(Point(-490, pos), Point(490, pos)), 0, 0, 1),
          Path(Line(Point(-5, pos), Point(5, pos)), 0, 0, 3),
          ..equation_grid(pos + step, limit, step)
        ]
      }
  }
}

fn equation_labels() -> List(Path) {
  [
${labelPaths.join("\n")}
  ]
}
`,
    );
  } catch (error) {
    return Result$Error(
      error instanceof Error
        ? error.message
        : "Could not generate the equation drawing.",
    );
  }
}

export function preview(source, canvasId, xRange, onComplete) {
  const drawNow = () => {
    const canvas = globalThis.document?.getElementById(canvasId);
    if (!canvas) return;
    let compiled;
    try {
      compiled = compileEquations(source, xRange);
      renderDesmosPreview(canvas, compiled);
      onComplete(Result$Ok(undefined));
    } catch (error) {
      // Keep rendering clean coordinate axes even while the user is mid-expression
      renderDesmosPreview(canvas, {
        curves: [],
        range: computeRange(xRange),
        empty: true,
      });
      onComplete(
        Result$Error(
          error instanceof Error
            ? error.message
            : "Could not preview the equation.",
        ),
      );
    }
  };

  if (globalThis.document?.getElementById(canvasId)) {
    drawNow();
  } else if (typeof globalThis.requestAnimationFrame === "function") {
    globalThis.requestAnimationFrame(drawNow);
  } else {
    drawNow();
  }
}

function formatTick(value) {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function renderDesmosPreview(canvas, compiled) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const { range, curves } = compiled;
  const toX = (x) => ((x - range.xMin) / (range.xMax - range.xMin)) * w;
  const toY = (y) => ((range.yMax - y) / (range.yMax - range.yMin)) * h;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#0b0b17";
  ctx.fillRect(0, 0, w, h);

  const stepX = niceStep(range.xr);
  const stepY = niceStep(range.yr);
  const lStep = labelStep(range.xr);
  const minorX = stepX / 2;
  const minorY = stepY / 2;

  // Minor gridlines
  ctx.strokeStyle = "#191c2e";
  ctx.lineWidth = 1;
  for (
    let x = -Math.floor(range.xr / minorX) * minorX;
    x <= range.xr;
    x += minorX
  ) {
    const px = Math.round(toX(x)) + 0.5;
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, h);
    ctx.stroke();
  }
  for (
    let y = -Math.floor(range.yr / minorY) * minorY;
    y <= range.yr;
    y += minorY
  ) {
    const py = Math.round(toY(y)) + 0.5;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(w, py);
    ctx.stroke();
  }

  // Major gridlines
  ctx.strokeStyle = "#2b3248";
  ctx.lineWidth = 1;
  for (let x = -Math.floor(range.xr / stepX) * stepX; x <= range.xr; x += stepX) {
    if (Math.abs(x) < 1e-6) continue;
    const px = Math.round(toX(x)) + 0.5;
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, h);
    ctx.stroke();
  }
  for (let y = -Math.floor(range.yr / stepY) * stepY; y <= range.yr; y += stepY) {
    if (Math.abs(y) < 1e-6) continue;
    const py = Math.round(toY(y)) + 0.5;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(w, py);
    ctx.stroke();
  }

  // Coordinate axes with arrowheads
  const originX = Math.round(toX(0)) + 0.5;
  const originY = Math.round(toY(0)) + 0.5;
  ctx.strokeStyle = "#93a4bd";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(6, originY);
  ctx.lineTo(w - 6, originY);
  ctx.moveTo(w - 13, originY - 4);
  ctx.lineTo(w - 6, originY);
  ctx.lineTo(w - 13, originY + 4);
  ctx.moveTo(originX, h - 6);
  ctx.lineTo(originX, 6);
  ctx.moveTo(originX - 4, 13);
  ctx.lineTo(originX, 6);
  ctx.lineTo(originX + 4, 13);
  ctx.stroke();

  // Numeric tick labels
  ctx.fillStyle = "#8a9bb5";
  ctx.font = "10px ui-monospace, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let x = -Math.floor(range.xr / stepX) * stepX; x <= range.xr; x += stepX) {
    if (Math.abs(x) < 1e-6) continue;
    const px = toX(x);
    if (px < 16 || px > w - 16) continue;
    const isMajor = Math.abs(Math.round(x / lStep) * lStep - x) < 1e-6;
    ctx.beginPath();
    ctx.moveTo(px, originY - (isMajor ? 4 : 2));
    ctx.lineTo(px, originY + (isMajor ? 4 : 2));
    ctx.stroke();
    if (isMajor) {
      ctx.fillText(formatTick(x), px, Math.min(h - 14, originY + 5));
    }
  }

  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let y = -Math.floor(range.yr / stepY) * stepY; y <= range.yr; y += stepY) {
    if (Math.abs(y) < 1e-6) continue;
    const py = toY(y);
    if (py < 14 || py > h - 14) continue;
    const isMajor = Math.abs(Math.round(y / lStep) * lStep - y) < 1e-6;
    ctx.beginPath();
    ctx.moveTo(originX - (isMajor ? 4 : 2), py);
    ctx.lineTo(originX + (isMajor ? 4 : 2), py);
    ctx.stroke();
    if (isMajor) {
      ctx.fillText(formatTick(y), Math.max(24, originX - 6), py);
    }
  }

  // Curves
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const curve of curves) {
    ctx.strokeStyle = curve.color;
    ctx.beginPath();
    let started = false;
    let prevIndex = -2;
    for (const { a, b, index } of curve.segments) {
      if (!started || index !== prevIndex + 1) {
        ctx.moveTo(toX(a.x), toY(a.y));
        started = true;
      }
      ctx.lineTo(toX(b.x), toY(b.y));
      prevIndex = index;
    }
    ctx.stroke();
  }
}

function parse(source) {
  const tokens = tokenize(source);
  let position = 0;

  function peek() {
    return tokens[position];
  }

  function take() {
    return tokens[position++];
  }

  function expect(value) {
    const token = take();
    if (token.value !== value) {
      throw new Error(`Expected '${value}' in the equation.`);
    }
  }

  function primary() {
    const token = take();
    if (token.type === "number") return { type: "number", value: token.value };

    if (token.type === "identifier") {
      const name = token.value.toLowerCase();
      if (name === "x") return { type: "x" };
      if (name === "pi" || name === "e") return { type: "constant", name };
      if (
        name === "sin" ||
        name === "cos" ||
        name === "tan" ||
        name === "sqrt" ||
        name === "abs" ||
        name === "ln" ||
        name === "log" ||
        name === "exp"
      ) {
        expect("(");
        const argument = expression(0);
        expect(")");
        return { type: "function", name, argument };
      }
      throw new Error(
        `Unknown name '${token.value}'. Use x, pi, e, sin, cos, tan, sqrt, abs, ln, log, or exp.`,
      );
    }

    if (token.value === "(") {
      const nested = expression(0);
      expect(")");
      return nested;
    }

    throw new Error(
      "Expected a number, x, a function, or a parenthesized expression.",
    );
  }

  function prefix() {
    if (peek().value === "+" || peek().value === "-") {
      const operator = take().value;
      return { type: "unary", operator, operand: expression(3) };
    }
    return primary();
  }

  function expression(minimumPrecedence) {
    let left = prefix();
    const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 4 };

    while (true) {
      const next = peek();
      const implicitMultiplication =
        next.type === "number" ||
        next.type === "identifier" ||
        next.value === "(";
      const currentPrecedence = implicitMultiplication
        ? precedence["*"]
        : precedence[next.value];
      if (
        currentPrecedence === undefined ||
        currentPrecedence < minimumPrecedence
      ) {
        break;
      }

      const operator = implicitMultiplication ? "*" : take().value;
      const nextMinimum =
        operator === "^" ? currentPrecedence : currentPrecedence + 1;
      const right = expression(nextMinimum);
      left = { type: "binary", operator, left, right };
    }
    return left;
  }

  const result = expression(0);
  if (peek().type !== "end") {
    throw new Error(`Unexpected '${peek().value}' after the equation.`);
  }
  return result;
}

function tokenize(source) {
  const tokens = [];
  let position = 0;
  while (position < source.length) {
    const rest = source.slice(position);
    if (/^\s/.test(rest)) {
      position += 1;
      continue;
    }

    const number = rest.match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
    if (number) {
      tokens.push({ type: "number", value: Number(number[0]) });
      position += number[0].length;
    } else {
      const identifier = rest.match(/^[A-Za-z][A-Za-z0-9_]*/);
      if (identifier) {
        tokens.push({ type: "identifier", value: identifier[0] });
        position += identifier[0].length;
      } else if ("+-*/^()".includes(rest[0])) {
        tokens.push({ type: "operator", value: rest[0] });
        position += 1;
      } else {
        throw new Error(`Unexpected character '${rest[0]}' in the equation.`);
      }
    }

    if (tokens.length > 400) {
      throw new Error("Equation has too many parts (maximum 400).");
    }
  }
  tokens.push({ type: "end", value: "" });
  return tokens;
}

function evaluate(node, x) {
  switch (node.type) {
    case "number":
      return node.value;
    case "x":
      return x;
    case "constant":
      return node.name === "pi" ? Math.PI : Math.E;
    case "unary": {
      const value = evaluate(node.operand, x);
      return node.operator === "-" ? -value : value;
    }
    case "binary": {
      const left = evaluate(node.left, x);
      const right = evaluate(node.right, x);
      switch (node.operator) {
        case "+":
          return left + right;
        case "-":
          return left - right;
        case "*":
          return left * right;
        case "/":
          return left / right;
        case "^":
          return Math.pow(left, right);
      }
      throw new Error("Unsupported operator in the equation.");
    }
    case "function": {
      const value = evaluate(node.argument, x);
      switch (node.name) {
        case "sin":
          return Math.sin(value);
        case "cos":
          return Math.cos(value);
        case "tan":
          return Math.tan(value);
        case "sqrt":
          return value < 0 ? Number.NaN : Math.sqrt(value);
        case "abs":
          return Math.abs(value);
        case "ln":
          return value <= 0 ? Number.NaN : Math.log(value);
        case "log":
          return value <= 0 ? Number.NaN : Math.log10(value);
        case "exp":
          return Math.exp(value);
      }
      throw new Error("Unsupported function in the equation.");
    }
    default:
      throw new Error("Unsupported expression in the equation.");
  }
}
