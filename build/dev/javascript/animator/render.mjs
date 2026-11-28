//# sourceMappingURL=render.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Cubic, Curve, Line, Point, Spline } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

function append_catmull_rom(
  loop$p0,
  loop$p1,
  loop$p2,
  loop$p3,
  loop$step,
  loop$subdivisions,
  loop$acc
) {
  while (true) {
    let p0 = loop$p0;
    let p1 = loop$p1;
    let p2 = loop$p2;
    let p3 = loop$p3;
    let step = loop$step;
    let subdivisions = loop$subdivisions;
    let acc = loop$acc;
    let $ = step > subdivisions;
    if ($) {
      return acc;
    } else {
      let t = divideFloat($int.to_float(step), $int.to_float(subdivisions));
      let t2 = t * t;
      let t3 = t2 * t;
      let x = 0.5 * ((((2.0 * p1.x) + ((p2.x - p0.x) * t)) + (((((2.0 * p0.x) - (5.0 * p1.x)) + (4.0 * p2.x)) - p3.x) * t2)) + (((((0.0 - p0.x) + (3.0 * p1.x)) - (3.0 * p2.x)) + p3.x) * t3));
      let y = 0.5 * ((((2.0 * p1.y) + ((p2.y - p0.y) * t)) + (((((2.0 * p0.y) - (5.0 * p1.y)) + (4.0 * p2.y)) - p3.y) * t2)) + (((((0.0 - p0.y) + (3.0 * p1.y)) - (3.0 * p2.y)) + p3.y) * t3));
      loop$p0 = p0;
      loop$p1 = p1;
      loop$p2 = p2;
      loop$p3 = p3;
      loop$step = step + 1;
      loop$subdivisions = subdivisions;
      loop$acc = listPrepend(new Point(x, y), acc);
    }
  }
}

function spline_segments(loop$p0, loop$rest, loop$subdivisions, loop$acc) {
  while (true) {
    let p0 = loop$p0;
    let rest = loop$rest;
    let subdivisions = loop$subdivisions;
    let acc = loop$acc;
    if (rest instanceof $Empty) {
      return acc;
    } else {
      let $ = rest.tail;
      if ($ instanceof $Empty) {
        return acc;
      } else {
        let $1 = $.tail;
        if ($1 instanceof $Empty) {
          let p1 = rest.head;
          let p2 = $.head;
          let virtual_end = new Point((2.0 * p2.x) - p1.x, (2.0 * p2.y) - p1.y);
          return append_catmull_rom(
            p0,
            p1,
            p2,
            virtual_end,
            1,
            subdivisions,
            acc,
          );
        } else {
          let p1 = rest.head;
          let p2 = $.head;
          let p3 = $1.head;
          let tail = $1.tail;
          let next_acc = append_catmull_rom(
            p0,
            p1,
            p2,
            p3,
            1,
            subdivisions,
            acc,
          );
          loop$p0 = p1;
          loop$rest = listPrepend(p2, listPrepend(p3, tail));
          loop$subdivisions = subdivisions;
          loop$acc = next_acc;
        }
      }
    }
  }
}

function tessellate_spline(pts) {
  if (pts instanceof $Empty) {
    return pts;
  } else {
    let $ = pts.tail;
    if ($ instanceof $Empty) {
      return pts;
    } else if ($.tail instanceof $Empty) {
      return pts;
    } else {
      let first = pts.head;
      let second = $.head;
      let _block;
      let $1 = $list.length(pts) >= 25;
      if ($1) {
        _block = 4;
      } else {
        _block = 8;
      }
      let subdivisions = _block;
      let virtual_start = new Point(
        (2.0 * first.x) - second.x,
        (2.0 * first.y) - second.y,
      );
      let _pipe = spline_segments(
        virtual_start,
        pts,
        subdivisions,
        listPrepend(first, $List$Empty$const),
      );
      return $list.reverse(_pipe);
    }
  }
}

function sample_steps_loop(loop$i, loop$steps, loop$denom, loop$eval, loop$acc) {
  while (true) {
    let i = loop$i;
    let steps = loop$steps;
    let denom = loop$denom;
    let eval$ = loop$eval;
    let acc = loop$acc;
    let $ = i > steps;
    if ($) {
      return acc;
    } else {
      let t = divideFloat($int.to_float(i), denom);
      loop$i = i + 1;
      loop$steps = steps;
      loop$denom = denom;
      loop$eval = eval$;
      loop$acc = listPrepend(eval$(t), acc);
    }
  }
}

function sample_steps(steps, eval$) {
  let denom = $int.to_float(steps);
  let _pipe = sample_steps_loop(0, steps, denom, eval$, $List$Empty$const);
  return $list.reverse(_pipe);
}

function tessellate_cubic(p0, p1, p2, p3, steps) {
  return sample_steps(
    steps,
    (t) => {
      let u = 1.0 - t;
      let u2 = u * u;
      let t2 = t * t;
      let w0 = u2 * u;
      let w1 = (3.0 * u2) * t;
      let w2 = (3.0 * u) * t2;
      let w3 = t2 * t;
      return new Point(
        (((w0 * p0.x) + (w1 * p1.x)) + (w2 * p2.x)) + (w3 * p3.x),
        (((w0 * p0.y) + (w1 * p1.y)) + (w2 * p2.y)) + (w3 * p3.y),
      );
    },
  );
}

function tessellate_quadratic(p0, p1, p2, steps) {
  return sample_steps(
    steps,
    (t) => {
      let u = 1.0 - t;
      let w0 = u * u;
      let w1 = (2.0 * u) * t;
      let w2 = t * t;
      return new Point(
        ((w0 * p0.x) + (w1 * p1.x)) + (w2 * p2.x),
        ((w0 * p0.y) + (w1 * p1.y)) + (w2 * p2.y),
      );
    },
  );
}

export function render_path(path, color) {
  let _block;
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    _block = listPrepend(a, listPrepend(b, $List$Empty$const));
  } else if ($ instanceof Curve) {
    let a = $.start;
    let b = $.control;
    let c = $.end;
    _block = tessellate_quadratic(a, b, c, 24);
  } else if ($ instanceof Cubic) {
    let a = $.start;
    let b = $.control1;
    let c = $.control2;
    let d = $.end;
    _block = tessellate_cubic(a, b, c, d, 30);
  } else {
    let pts = $.points;
    _block = tessellate_spline(pts);
  }
  let points = _block;
  return new RenderPath(points, path.thickness, color, path.start, path.end);
}
