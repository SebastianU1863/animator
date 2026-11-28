//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "line",
    "fn draw(start_x: Int, end_x: Int) -> List(Path) {\n  let start = Point(start_x * 8 - 400, -200)\n  let end = Point(end_x * 8 - 400, 200)\n  [Path(Line(start, end), 0, 20, 4)]\n}\n",
  ],
  listPrepend(
    [
      "taylor_sine",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let terms = 2 + shape_slider / 12\n  sine_segments(-300, terms)\n}\n\nfn sine_segments(x: Int, terms: Int) -> List(Path) {\n  case x >= 300 {\n    True -> []\n    False -> {\n      let next_x = x + 10\n      let y = sine_taylor(x, x, 0, terms, 0)\n      let next_y = sine_taylor(next_x, next_x, 0, terms, 0)\n      let start = { x + 300 } / 5\n      [\n        Path(\n          Line(\n            Point(x * 4 / 3, 0 - y * 3),\n            Point(next_x * 4 / 3, 0 - next_y * 3),\n          ),\n          start,\n          start + 2,\n          2,\n        ),\n        ..sine_segments(next_x, terms)\n      ]\n    }\n  }\n}\n\nfn sine_taylor(x: Int, term: Int, n: Int, terms: Int, sum: Int) -> Int {\n  case n == terms {\n    True -> sum\n    False -> {\n      let next_sum = sum + term\n      let even_denominator = n * 2 + 2\n      let odd_denominator = n * 2 + 3\n      let denominator = 10000 * even_denominator * odd_denominator\n      let next_term = { 0 - term * x * x } / denominator\n      sine_taylor(x, next_term, n + 1, terms, next_sum)\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "fan",
        "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
      ],
      listPrepend(
        [
          "square_spiral",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "string_art",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
          ],
          listPrepend(
            [
              "tree",
              "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
            ],
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ),
);
