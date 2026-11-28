//// Generate and preview a drawing program from user-entered equations.

@external(javascript, "./equation_ffi.mjs", "generate")
pub fn generate(source: String, x_range: Float) -> Result(String, String)

@external(javascript, "./equation_ffi.mjs", "preview")
pub fn preview(
  source: String,
  canvas_id: String,
  x_range: Float,
  on_complete: fn(Result(Nil, String)) -> Nil,
) -> Nil
