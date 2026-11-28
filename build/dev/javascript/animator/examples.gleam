//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "line",
    "fn draw(start_x: Int, end_x: Int) -> List(Path) {
  let start = Point(start_x * 8 - 400, -200)
  let end = Point(end_x * 8 - 400, 200)
  [Path(Line(start, end), 0, 20, 4)]
}
",
  ),
  #(
    "taylor_sine",
    "fn draw(shape_slider: Int) -> List(Path) {
  let terms = 2 + shape_slider / 12
  sine_segments(-300, terms)
}

fn sine_segments(x: Int, terms: Int) -> List(Path) {
  case x >= 300 {
    True -> []
    False -> {
      let next_x = x + 10
      let y = sine_taylor(x, x, 0, terms, 0)
      let next_y = sine_taylor(next_x, next_x, 0, terms, 0)
      let start = { x + 300 } / 5
      [
        Path(
          Line(
            Point(x * 4 / 3, 0 - y * 3),
            Point(next_x * 4 / 3, 0 - next_y * 3),
          ),
          start,
          start + 2,
          2,
        ),
        ..sine_segments(next_x, terms)
      ]
    }
  }
}

fn sine_taylor(x: Int, term: Int, n: Int, terms: Int, sum: Int) -> Int {
  case n == terms {
    True -> sum
    False -> {
      let next_sum = sum + term
      let even_denominator = n * 2 + 2
      let odd_denominator = n * 2 + 3
      let denominator = 10000 * even_denominator * odd_denominator
      let next_term = { 0 - term * x * x } / denominator
      sine_taylor(x, next_term, n + 1, terms, next_sum)
    }
  }
}
",
  ),
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
]
