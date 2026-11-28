//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Curve extends $CustomType {
  constructor(start, control, end) {
    super();
    this.start = start;
    this.control = control;
    this.end = end;
  }
}
export const Shape$Curve = (start, control, end) =>
  new Curve(start, control, end);
export const Shape$isCurve = (value) => value instanceof Curve;
export const Shape$Curve$start = (value) => value.start;
export const Shape$Curve$0 = (value) => value.start;
export const Shape$Curve$control = (value) => value.control;
export const Shape$Curve$1 = (value) => value.control;
export const Shape$Curve$end = (value) => value.end;
export const Shape$Curve$2 = (value) => value.end;

export class Cubic extends $CustomType {
  constructor(start, control1, control2, end) {
    super();
    this.start = start;
    this.control1 = control1;
    this.control2 = control2;
    this.end = end;
  }
}
export const Shape$Cubic = (start, control1, control2, end) =>
  new Cubic(start, control1, control2, end);
export const Shape$isCubic = (value) => value instanceof Cubic;
export const Shape$Cubic$start = (value) => value.start;
export const Shape$Cubic$0 = (value) => value.start;
export const Shape$Cubic$control1 = (value) => value.control1;
export const Shape$Cubic$1 = (value) => value.control1;
export const Shape$Cubic$control2 = (value) => value.control2;
export const Shape$Cubic$2 = (value) => value.control2;
export const Shape$Cubic$end = (value) => value.end;
export const Shape$Cubic$3 = (value) => value.end;

export class Spline extends $CustomType {
  constructor(points) {
    super();
    this.points = points;
  }
}
export const Shape$Spline = (points) => new Spline(points);
export const Shape$isSpline = (value) => value instanceof Spline;
export const Shape$Spline$points = (value) => value.points;
export const Shape$Spline$0 = (value) => value.points;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
