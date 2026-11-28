//// Trace an uploaded image into a monochrome or colored line drawing program.

@external(javascript, "./image_ffi.mjs", "generate")
pub fn generate(
  input_id: String,
  style: String,
  colored: Bool,
  detail: Int,
  on_complete: fn(Result(String, String)) -> Nil,
) -> Nil

@external(javascript, "./image_ffi.mjs", "preview")
pub fn preview(
  input_id: String,
  canvas_id: String,
  style: String,
  colored: Bool,
  detail: Int,
  on_complete: fn(Result(String, String)) -> Nil,
) -> Nil

@external(javascript, "./image_ffi.mjs", "clearPreview")
pub fn clear_preview(canvas_id: String) -> Nil
