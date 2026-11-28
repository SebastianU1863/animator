//// Convert each shape into a list of points called a RenderPath.

import gleam/int
import gleam/list
import shape.{
  type Path, type Point, Cubic, Curve, Line, Point, Spline,
}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

pub fn render_path(path: Path, color: String) -> RenderPath {
  let points = case path.shape {
    Line(a, b) -> [a, b]
    Curve(a, b, c) -> tessellate_quadratic(a, b, c, 24)
    Cubic(a, b, c, d) -> tessellate_cubic(a, b, c, d, 30)
    Spline(pts) -> tessellate_spline(pts)
  }
  RenderPath(points, path.thickness, color, path.start, path.end)
}

fn sample_steps(steps: Int, eval: fn(Float) -> Point) -> List(Point) {
  let denom = int.to_float(steps)
  sample_steps_loop(0, steps, denom, eval, [])
  |> list.reverse
}

fn sample_steps_loop(
  i: Int,
  steps: Int,
  denom: Float,
  eval: fn(Float) -> Point,
  acc: List(Point),
) -> List(Point) {
  case i > steps {
    True -> acc
    False -> {
      let t = int.to_float(i) /. denom
      sample_steps_loop(i + 1, steps, denom, eval, [eval(t), ..acc])
    }
  }
}

fn tessellate_quadratic(
  p0: Point,
  p1: Point,
  p2: Point,
  steps: Int,
) -> List(Point) {
  sample_steps(steps, fn(t) {
    let u = 1.0 -. t
    let w0 = u *. u
    let w1 = 2.0 *. u *. t
    let w2 = t *. t
    Point(
      w0 *. p0.x +. w1 *. p1.x +. w2 *. p2.x,
      w0 *. p0.y +. w1 *. p1.y +. w2 *. p2.y,
    )
  })
}

fn tessellate_cubic(
  p0: Point,
  p1: Point,
  p2: Point,
  p3: Point,
  steps: Int,
) -> List(Point) {
  sample_steps(steps, fn(t) {
    let u = 1.0 -. t
    let u2 = u *. u
    let t2 = t *. t
    let w0 = u2 *. u
    let w1 = 3.0 *. u2 *. t
    let w2 = 3.0 *. u *. t2
    let w3 = t2 *. t
    Point(
      w0 *. p0.x +. w1 *. p1.x +. w2 *. p2.x +. w3 *. p3.x,
      w0 *. p0.y +. w1 *. p1.y +. w2 *. p2.y +. w3 *. p3.y,
    )
  })
}

fn tessellate_spline(pts: List(Point)) -> List(Point) {
  case pts {
    [] | [_] -> pts
    [a, b] -> [a, b]
    [first, second, ..] -> {
      let subdivisions = case list.length(pts) >= 25 {
        True -> 4
        False -> 8
      }
      let virtual_start =
        Point(2.0 *. first.x -. second.x, 2.0 *. first.y -. second.y)
      spline_segments(virtual_start, pts, subdivisions, [first])
      |> list.reverse
    }
  }
}

fn spline_segments(
  p0: Point,
  rest: List(Point),
  subdivisions: Int,
  acc: List(Point),
) -> List(Point) {
  case rest {
    [p1, p2, p3, ..tail] -> {
      let next_acc =
        append_catmull_rom(p0, p1, p2, p3, 1, subdivisions, acc)
      spline_segments(p1, [p2, p3, ..tail], subdivisions, next_acc)
    }
    [p1, p2] -> {
      let virtual_end = Point(2.0 *. p2.x -. p1.x, 2.0 *. p2.y -. p1.y)
      append_catmull_rom(p0, p1, p2, virtual_end, 1, subdivisions, acc)
    }
    _ -> acc
  }
}

fn append_catmull_rom(
  p0: Point,
  p1: Point,
  p2: Point,
  p3: Point,
  step: Int,
  subdivisions: Int,
  acc: List(Point),
) -> List(Point) {
  case step > subdivisions {
    True -> acc
    False -> {
      let t = int.to_float(step) /. int.to_float(subdivisions)
      let t2 = t *. t
      let t3 = t2 *. t
      let x =
        0.5
        *. {
          2.0 *. p1.x
          +. { p2.x -. p0.x } *. t
          +. { 2.0 *. p0.x -. 5.0 *. p1.x +. 4.0 *. p2.x -. p3.x } *. t2
          +. { 0.0 -. p0.x +. 3.0 *. p1.x -. 3.0 *. p2.x +. p3.x } *. t3
        }
      let y =
        0.5
        *. {
          2.0 *. p1.y
          +. { p2.y -. p0.y } *. t
          +. { 2.0 *. p0.y -. 5.0 *. p1.y +. 4.0 *. p2.y -. p3.y } *. t2
          +. { 0.0 -. p0.y +. 3.0 *. p1.y -. 3.0 *. p2.y +. p3.y } *. t3
        }
      append_catmull_rom(
        p0,
        p1,
        p2,
        p3,
        step + 1,
        subdivisions,
        [Point(x, y), ..acc],
      )
    }
  }
}
