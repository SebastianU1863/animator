//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import equation
import errors
import examples
import glance
import gleam/dynamic/decode
import gleam/float
import gleam/int
import gleam/json
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/result
import gleam/string
import image
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

const drawings_storage_key = "animator.saved-drawings"

const current_drawing_storage_key = "animator.current-drawing"

const deleted_starter_drawings_storage_key = "animator.deleted-starter-drawings"

const delete_drawing_option = "__animator_delete_current_drawing__"

const reset_drawings_option = "__animator_reset_drawings__"

const image_file_input_id = "animator-image-file"

const image_preview_canvas_id = "animator-image-preview"

const equation_preview_canvas_id = "animator-equation-preview"

pub type Drawing {
  Drawing(name: String, source: String)
}

pub type DrawingAction {
  DeleteDrawing(String)
  ResetDrawings
}

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // The user's saved drawings and the one currently selected.
    drawings: List(Drawing),
    deleted_starter_drawings: List(String),
    current_drawing: String,
    // The values passed to draw, keyed by its parameter names.
    argument_sliders: List(#(String, Int)),
    selected_argument: String,
    // Playback speed as a multiple of normal speed.
    speed: Float,
    paused: Bool,
    // The new-drawing dialog's name field, when the dialog is open.
    new_drawing_name: Option(String),
    pending_drawing_source: Option(String),
    new_drawing_error: String,
    pending_drawing_action: Option(DrawingAction),
    drawing_action_error: String,
    equation_tab_open: Bool,
    image_tab_open: Bool,
    equation_input: String,
    equation_x_range: Float,
    equation_error: String,
    image_file_selected: Bool,
    image_style: String,
    image_colored: Bool,
    image_detail: Int,
    image_preview_status: String,
    image_generating: Bool,
    image_error: String,
    output: String,
  )
}

pub type Msg {
  SetCode(String)
  SetArgumentSlider(String)
  SelectArgument(String)
  SetSpeedSlider(String)
  TogglePause
  RestartAnimation
  SelectDrawing(String)
  SetNewDrawingName(String)
  CreateDrawing
  CancelNewDrawing
  ConfirmDrawingAction
  CancelDrawingAction
  ShowDrawingTab
  ShowEquationTab
  ShowImageTab
  SetEquation(String)
  ZoomEquation(Float)
  PickEquationExample(String)
  EquationPreviewed(Result(Nil, String))
  GenerateEquation
  SetImageFile(String)
  SetImageStyle(String)
  SetImageColored(Bool)
  SetImageDetail(String)
  ImagePreviewed(Result(String, String))
  GenerateImage
  ImageGenerated(Result(String, String))

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let deleted_starter_drawings = load_deleted_starter_drawings()
  let drawings = load_drawings(deleted_starter_drawings)
  let initial_drawing = load_current_drawing(drawings)
  let argument_sliders = slider_values_for(initial_drawing.source, [])
  #(
    Model(
      source: initial_drawing.source,
      code_open: True,
      drawings: drawings,
      deleted_starter_drawings: deleted_starter_drawings,
      current_drawing: initial_drawing.name,
      argument_sliders: argument_sliders,
      selected_argument: first_slider_name(argument_sliders),
      speed: 1.0,
      paused: False,
      new_drawing_name: None,
      pending_drawing_source: None,
      new_drawing_error: "",
      pending_drawing_action: None,
      drawing_action_error: "",
      equation_tab_open: False,
      image_tab_open: False,
      equation_input: "y = sin(x)",
      equation_x_range: 10.0,
      equation_error: "",
      image_file_selected: False,
      image_style: "flow",
      image_colored: False,
      image_detail: 3,
      image_preview_status: "",
      image_generating: False,
      image_error: "",
      output: "",
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(initial_drawing.source, SetCode),
      effect.from(fn(_) { render.set_speed(1.0) }),
      effect.from(fn(dispatch) { dispatch(SetCode(initial_drawing.source)) }),
    ]),
  )
}

fn load_current_drawing(drawings: List(Drawing)) -> Drawing {
  case data.storage_get(current_drawing_storage_key) {
    Ok(name) ->
      case find_drawing(drawings, name) {
        Some(drawing) -> drawing
        None -> first_drawing(drawings)
      }
    Error(Nil) -> first_drawing(drawings)
  }
}

fn first_drawing(drawings: List(Drawing)) -> Drawing {
  case drawings {
    [drawing, ..] -> drawing
    [] -> Drawing(name: "untitled", source: default_code)
  }
}

fn load_deleted_starter_drawings() -> List(String) {
  case data.storage_get(deleted_starter_drawings_storage_key) {
    Ok(stored) ->
      case json.parse(from: stored, using: decode.list(of: decode.string)) {
        Ok(names) -> names
        Error(_) -> []
      }
    Error(Nil) -> []
  }
}

fn load_drawings(deleted_starter_drawings: List(String)) -> List(Drawing) {
  let starter_drawings =
    list.filter(starter_drawings(), fn(drawing) {
      !list.contains(deleted_starter_drawings, drawing.name)
    })
  case data.storage_get(drawings_storage_key) {
    Ok(stored) ->
      case json.parse(from: stored, using: drawing_decoder()) {
        Ok(stored_drawings) -> {
          let drawings =
            list.filter(stored_drawings, fn(drawing) {
              !list.contains(deleted_starter_drawings, drawing.name)
            })
          list.fold(starter_drawings, drawings, fn(saved, starter) {
            case find_drawing(saved, starter.name) {
              Some(_) -> saved
              None -> list.append(saved, [starter])
            }
          })
        }
        Error(_) -> starter_drawings
      }
    Error(Nil) -> starter_drawings
  }
}

fn starter_drawings() -> List(Drawing) {
  list.map(examples.all, fn(drawing) {
    let #(name, source) = drawing
    Drawing(name:, source:)
  })
}

fn drawing_decoder() -> decode.Decoder(List(Drawing)) {
  decode.list(of: {
    use name <- decode.field("name", decode.string)
    use source <- decode.field("source", decode.string)
    decode.success(Drawing(name:, source:))
  })
}

fn persist_drawings(drawings: List(Drawing)) -> Nil {
  let stored =
    json.array(drawings, fn(drawing) {
      json.object([
        #("name", json.string(drawing.name)),
        #("source", json.string(drawing.source)),
      ])
    })
    |> json.to_string
  data.storage_set(drawings_storage_key, stored)
}

fn persist_deleted_starter_drawings(names: List(String)) -> Nil {
  let stored =
    json.array(names, fn(name) { json.string(name) })
    |> json.to_string
  data.storage_set(deleted_starter_drawings_storage_key, stored)
}

fn find_drawing(drawings: List(Drawing), name: String) -> Option(Drawing) {
  case drawings {
    [] -> None
    [drawing, ..rest] ->
      case drawing.name == name {
        True -> Some(drawing)
        False -> find_drawing(rest, name)
      }
  }
}

fn upsert_drawing(
  drawings: List(Drawing),
  name: String,
  source: String,
) -> List(Drawing) {
  case drawings {
    [] -> [Drawing(name:, source:)]
    [drawing, ..rest] ->
      case drawing.name == name {
        True -> [Drawing(name:, source:), ..rest]
        False -> [drawing, ..upsert_drawing(rest, name, source)]
      }
  }
}

fn draw_argument_names(source: String) -> Option(List(String)) {
  case glance.module(source) {
    Error(_) -> None
    Ok(module) ->
      case
        list.filter(module.functions, fn(definition) {
          definition.definition.name == "draw"
        })
      {
        [] -> Some([])
        [definition, ..] -> {
          let glance.Definition(_, function) = definition
          Some(
            list.map(function.parameters, fn(parameter) {
              case parameter.name {
                glance.Named(name) -> name
                glance.Discarded(name) -> "_" <> name
              }
            }),
          )
        }
      }
  }
}

fn slider_values_for(
  source: String,
  previous: List(#(String, Int)),
) -> List(#(String, Int)) {
  case draw_argument_names(source) {
    Some(names) ->
      list.map(names, fn(name) {
        let value = case slider_value(previous, name) {
          Some(value) -> value
          None -> 10
        }
        #(name, value)
      })
    None -> previous
  }
}

fn slider_value(sliders: List(#(String, Int)), name: String) -> Option(Int) {
  case sliders {
    [] -> None
    [#(slider_name, value), ..rest] ->
      case slider_name == name {
        True -> Some(value)
        False -> slider_value(rest, name)
      }
  }
}

fn first_slider_name(sliders: List(#(String, Int))) -> String {
  case sliders {
    [#(name, _), ..] -> name
    [] -> ""
  }
}

fn selected_argument_for(
  sliders: List(#(String, Int)),
  preferred: String,
) -> String {
  case slider_value(sliders, preferred) {
    Some(_) -> preferred
    None -> first_slider_name(sliders)
  }
}

fn set_slider_value(
  sliders: List(#(String, Int)),
  name: String,
  value: Int,
) -> List(#(String, Int)) {
  list.map(sliders, fn(slider) {
    let #(slider_name, current) = slider
    case slider_name == name {
      True -> #(slider_name, value)
      False -> #(slider_name, current)
    }
  })
}

fn run_source(
  slider_values: List(Int),
  source: String,
) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(slider_values, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    SetCode(text) -> {
      let drawings = upsert_drawing(model.drawings, model.current_drawing, text)
      persist_drawings(drawings)
      update_drawing(Model(..model, drawings: drawings), text, False)
    }

    SelectDrawing(name) ->
      case name {
        "" -> #(
          Model(
            ..model,
            new_drawing_name: Some(""),
            pending_drawing_source: None,
            new_drawing_error: "",
          ),
          effect.none(),
        )
        _ ->
          case name == delete_drawing_option {
            True -> #(
              Model(
                ..model,
                pending_drawing_action: Some(DeleteDrawing(
                  model.current_drawing,
                )),
                drawing_action_error: "",
              ),
              effect.none(),
            )
            False ->
              case name == reset_drawings_option {
                True -> #(
                  Model(
                    ..model,
                    pending_drawing_action: Some(ResetDrawings),
                    drawing_action_error: "",
                  ),
                  effect.none(),
                )
                False -> select_drawing(model, name)
              }
          }
      }
    SetNewDrawingName(name) -> #(
      Model(..model, new_drawing_name: Some(name), new_drawing_error: ""),
      effect.none(),
    )
    CreateDrawing ->
      case model.new_drawing_name {
        Some(name) -> create_drawing(model, string.trim(name))
        None -> #(model, effect.none())
      }
    CancelNewDrawing -> #(
      Model(
        ..model,
        new_drawing_name: None,
        pending_drawing_source: None,
        new_drawing_error: "",
      ),
      effect.none(),
    )
    ConfirmDrawingAction ->
      case model.pending_drawing_action {
        Some(DeleteDrawing(name)) -> delete_drawing(model, name)
        Some(ResetDrawings) -> reset_drawings(model)
        None -> #(model, effect.none())
      }
    CancelDrawingAction -> #(
      Model(..model, pending_drawing_action: None, drawing_action_error: ""),
      effect.none(),
    )

    ShowDrawingTab -> #(
      Model(
        ..model,
        equation_tab_open: False,
        image_tab_open: False,
        image_file_selected: False,
        image_preview_status: "",
      ),
      effect.none(),
    )
    ShowEquationTab -> #(
      Model(
        ..model,
        equation_tab_open: True,
        image_tab_open: False,
        image_file_selected: False,
        image_preview_status: "",
        equation_error: "",
      ),
      preview_equation_effect(model.equation_input, model.equation_x_range),
    )
    ShowImageTab -> #(
      Model(
        ..model,
        equation_tab_open: False,
        image_tab_open: True,
        image_error: "",
      ),
      effect.none(),
    )
    SetEquation(text) -> #(
      Model(..model, equation_input: text, equation_error: ""),
      preview_equation_effect(text, model.equation_x_range),
    )
    ZoomEquation(next_range) -> {
      let clamped = float.clamp(next_range, 2.0, 40.0)
      #(
        Model(..model, equation_x_range: clamped, equation_error: ""),
        preview_equation_effect(model.equation_input, clamped),
      )
    }
    PickEquationExample(expr) -> #(
      Model(..model, equation_input: expr, equation_error: ""),
      preview_equation_effect(expr, model.equation_x_range),
    )
    EquationPreviewed(Ok(Nil)) -> #(
      Model(..model, equation_error: ""),
      effect.none(),
    )
    EquationPreviewed(Error(message)) ->
      case string.trim(model.equation_input) == "" {
        True -> #(Model(..model, equation_error: ""), effect.none())
        False -> #(Model(..model, equation_error: message), effect.none())
      }
    GenerateEquation ->
      case equation.generate(model.equation_input, model.equation_x_range) {
        Ok(source) -> #(
          Model(
            ..model,
            new_drawing_name: Some(""),
            pending_drawing_source: Some(source),
            new_drawing_error: "",
            equation_error: "",
            equation_tab_open: False,
            image_tab_open: False,
          ),
          effect.none(),
        )
        Error(message) -> #(
          Model(..model, equation_error: message),
          effect.none(),
        )
      }
    SetImageFile(path) ->
      case path != "" {
        False -> #(
          Model(
            ..model,
            image_file_selected: False,
            image_preview_status: "",
            image_error: "",
          ),
          effect.from(fn(_) { image.clear_preview(image_preview_canvas_id) }),
        )
        True -> #(
          Model(
            ..model,
            image_file_selected: True,
            image_preview_status: "Tracing preview...",
            image_error: "",
          ),
          preview_image_effect(
            model.image_style,
            model.image_colored,
            model.image_detail,
          ),
        )
      }
    SetImageStyle(style) -> {
      let next_model =
        Model(
          ..model,
          image_style: style,
          image_error: "",
          image_preview_status: case model.image_file_selected {
            True -> "Tracing preview..."
            False -> ""
          },
        )
      let fx = case model.image_file_selected {
        True ->
          preview_image_effect(style, model.image_colored, model.image_detail)
        False -> effect.none()
      }
      #(next_model, fx)
    }
    SetImageColored(colored) -> {
      let next_model =
        Model(
          ..model,
          image_colored: colored,
          image_error: "",
          image_preview_status: case model.image_file_selected {
            True -> "Tracing preview..."
            False -> ""
          },
        )
      let fx = case model.image_file_selected {
        True ->
          preview_image_effect(model.image_style, colored, model.image_detail)
        False -> effect.none()
      }
      #(next_model, fx)
    }
    SetImageDetail(value) ->
      case int.parse(value) {
        Ok(raw_detail) -> {
          let detail = int.clamp(raw_detail, 1, 5)
          let next_model =
            Model(
              ..model,
              image_detail: detail,
              image_error: "",
              image_preview_status: case model.image_file_selected {
                True -> "Tracing preview..."
                False -> ""
              },
            )
          let fx = case model.image_file_selected {
            True ->
              preview_image_effect(
                model.image_style,
                model.image_colored,
                detail,
              )
            False -> effect.none()
          }
          #(next_model, fx)
        }
        Error(_) -> #(model, effect.none())
      }
    ImagePreviewed(Ok(status)) -> #(
      Model(..model, image_preview_status: status, image_error: ""),
      effect.none(),
    )
    ImagePreviewed(Error(message)) -> #(
      Model(..model, image_preview_status: "", image_error: message),
      effect.none(),
    )
    GenerateImage ->
      case model.image_file_selected {
        False -> #(
          Model(..model, image_error: "Choose an image file first."),
          effect.none(),
        )
        True -> #(
          Model(..model, image_generating: True, image_error: ""),
          effect.from(fn(dispatch) {
            image.generate(
              image_file_input_id,
              model.image_style,
              model.image_colored,
              model.image_detail,
              fn(result) { dispatch(ImageGenerated(result)) },
            )
          }),
        )
      }
    ImageGenerated(Ok(source)) -> #(
      Model(
        ..model,
        new_drawing_name: Some(""),
        pending_drawing_source: Some(source),
        new_drawing_error: "",
        image_generating: False,
        image_file_selected: False,
        image_preview_status: "",
        image_error: "",
        equation_tab_open: False,
        image_tab_open: False,
      ),
      effect.none(),
    )
    ImageGenerated(Error(message)) -> #(
      Model(..model, image_generating: False, image_error: message),
      effect.none(),
    )

    SelectArgument(name) -> #(
      Model(..model, selected_argument: name),
      effect.none(),
    )

    SetArgumentSlider(value) ->
      case int.parse(value) {
        Ok(slider_value) ->
          update_drawing(
            Model(
              ..model,
              argument_sliders: set_slider_value(
                model.argument_sliders,
                model.selected_argument,
                slider_value,
              ),
            ),
            model.source,
            False,
          )
        Error(_) -> #(
          Model(..model, output: "Invalid argument slider value: " <> value),
          effect.none(),
        )
      }

    SetSpeedSlider(value) ->
      case parse_speed(value) {
        Ok(speed) -> {
          let rounded = round_to_hundredths(speed)
          #(
            Model(..model, speed: rounded, paused: rounded == 0.0),
            effect.from(fn(_) { render.set_speed(rounded) }),
          )
        }
        Error(_) -> #(
          Model(..model, output: "Invalid speed slider value: " <> value),
          effect.none(),
        )
      }

    TogglePause ->
      case model.paused {
        False -> #(
          Model(..model, paused: True),
          effect.from(fn(_) { render.set_speed(0.0) }),
        )
        True -> {
          let next_speed = case model.speed == 0.0 {
            True -> 1.0
            False -> round_to_hundredths(model.speed)
          }
          #(
            Model(..model, speed: next_speed, paused: False),
            effect.from(fn(_) { render.set_speed(next_speed) }),
          )
        }
      }

    RestartAnimation -> {
      let next_speed = case model.paused && model.speed == 0.0 {
        True -> 1.0
        False -> round_to_hundredths(model.speed)
      }
      #(
        Model(..model, speed: next_speed, paused: False),
        effect.from(fn(_) {
          render.set_speed(next_speed)
          render.reset_clock()
        }),
      )
    }
  }
}

fn select_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  let drawings =
    upsert_drawing(model.drawings, model.current_drawing, model.source)
  persist_drawings(drawings)
  case find_drawing(drawings, name) {
    Some(selected) -> {
      data.storage_set(current_drawing_storage_key, selected.name)
      let next_model =
        Model(..model, drawings: drawings, current_drawing: selected.name)
      let #(updated, drawing_effect) =
        update_drawing(next_model, selected.source, True)
      #(
        updated,
        effect.batch([
          editor.mount(selected.source, SetCode),
          drawing_effect,
        ]),
      )
    }
    None -> #(
      Model(..model, drawings: drawings, output: "That drawing was not found."),
      effect.none(),
    )
  }
}

fn create_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  case name {
    "" -> #(
      Model(..model, new_drawing_error: "Enter a name for the drawing."),
      effect.none(),
    )
    _ ->
      case name == delete_drawing_option || name == reset_drawings_option {
        True -> #(
          Model(..model, new_drawing_error: "That name is reserved."),
          effect.none(),
        )
        False ->
          case find_drawing(model.drawings, name) {
            Some(_) -> #(
              Model(
                ..model,
                new_drawing_error: "A drawing with that name already exists.",
              ),
              effect.none(),
            )
            None -> {
              let new_source = case model.pending_drawing_source {
                Some(source) -> source
                None -> model.source
              }
              let deleted_starter_drawings =
                list.filter(model.deleted_starter_drawings, fn(deleted_name) {
                  deleted_name != name
                })
              let drawings =
                upsert_drawing(
                  model.drawings,
                  model.current_drawing,
                  model.source,
                )
                |> list.append([Drawing(name: name, source: new_source)])
              persist_drawings(drawings)
              persist_deleted_starter_drawings(deleted_starter_drawings)
              data.storage_set(current_drawing_storage_key, name)
              let next_model =
                Model(
                  ..model,
                  drawings: drawings,
                  deleted_starter_drawings: deleted_starter_drawings,
                  current_drawing: name,
                  new_drawing_name: None,
                  pending_drawing_source: None,
                  new_drawing_error: "",
                )
              let #(updated, drawing_effect) =
                update_drawing(next_model, new_source, True)
              #(
                updated,
                effect.batch([
                  editor.mount(new_source, SetCode),
                  drawing_effect,
                ]),
              )
            }
          }
      }
  }
}

fn delete_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  let drawings =
    upsert_drawing(model.drawings, model.current_drawing, model.source)
  let remaining = list.filter(drawings, fn(drawing) { drawing.name != name })
  case find_drawing(drawings, name) {
    None -> #(
      Model(
        ..model,
        pending_drawing_action: None,
        drawing_action_error: "",
        output: "That drawing was not found.",
      ),
      effect.none(),
    )
    Some(_) ->
      case remaining == [] {
        True -> #(
          Model(
            ..model,
            drawing_action_error: "You can't delete the only drawing. Reset to defaults to restore starter drawings.",
          ),
          effect.none(),
        )
        False -> {
          let deleted_starter_drawings = case
            is_starter_drawing(name)
            && !list.contains(model.deleted_starter_drawings, name)
          {
            True -> [name, ..model.deleted_starter_drawings]
            False -> model.deleted_starter_drawings
          }
          let selected = first_drawing(remaining)
          persist_drawings(remaining)
          persist_deleted_starter_drawings(deleted_starter_drawings)
          data.storage_set(current_drawing_storage_key, selected.name)
          let next_model =
            Model(
              ..model,
              drawings: remaining,
              deleted_starter_drawings: deleted_starter_drawings,
              current_drawing: selected.name,
              pending_drawing_action: None,
              drawing_action_error: "",
            )
          let #(updated, drawing_effect) =
            update_drawing(next_model, selected.source, True)
          #(
            updated,
            effect.batch([
              editor.mount(selected.source, SetCode),
              drawing_effect,
            ]),
          )
        }
      }
  }
}

fn reset_drawings(model: Model) -> #(Model, Effect(Msg)) {
  let drawings = starter_drawings()
  let selected = first_drawing(drawings)
  persist_drawings(drawings)
  persist_deleted_starter_drawings([])
  data.storage_set(current_drawing_storage_key, selected.name)
  let next_model =
    Model(
      ..model,
      drawings: drawings,
      deleted_starter_drawings: [],
      current_drawing: selected.name,
      pending_drawing_action: None,
      drawing_action_error: "",
    )
  let #(updated, drawing_effect) =
    update_drawing(next_model, selected.source, True)
  #(
    updated,
    effect.batch([
      editor.mount(selected.source, SetCode),
      drawing_effect,
    ]),
  )
}

fn is_starter_drawing(name: String) -> Bool {
  list.any(examples.all, fn(example) {
    let #(starter_name, _) = example
    starter_name == name
  })
}

fn parse_speed(value: String) -> Result(Float, Nil) {
  case int.parse(value) {
    Ok(speed) -> Ok(int.to_float(speed))
    Error(_) -> float.parse(value)
  }
}

fn round_to_hundredths(value: Float) -> Float {
  int.to_float(float.round(value *. 100.0)) /. 100.0
}

fn segment_color(index: Int) -> String {
  case index % 6 {
    0 -> "#89ddff"
    1 -> "#c792ea"
    2 -> "#f78c6c"
    3 -> "#c3e88d"
    4 -> "#ffcb6b"
    _ -> "#82aaff"
  }
}

fn render_equation_paths(
  paths: List(Path),
  source: String,
) -> List(render.RenderPath) {
  let curve_colors = equation_curve_colors(source)
  let coord_count = int.max(0, list.length(paths) - list.length(curve_colors))
  render_equation_paths_loop(paths, coord_count, curve_colors, [])
  |> list.reverse
}

fn render_equation_paths_loop(
  paths: List(Path),
  coord_remaining: Int,
  curve_colors: List(String),
  acc: List(render.RenderPath),
) -> List(render.RenderPath) {
  case paths {
    [] -> acc
    [path, ..rest_paths] ->
      case coord_remaining > 0 {
        True -> {
          let color = case path.thickness == 1.0 {
            True -> "#344052"
            False ->
              case path.thickness == 3.0 {
                True -> "#93a4bd"
                False -> "#8a9bb5"
              }
          }
          render_equation_paths_loop(
            rest_paths,
            coord_remaining - 1,
            curve_colors,
            [render.render_path(path, color), ..acc],
          )
        }
        False -> {
          let #(color, next_colors) = case curve_colors {
            [c, ..rest] -> #(c, rest)
            [] -> #("#89ddff", [])
          }
          render_equation_paths_loop(rest_paths, 0, next_colors, [
            render.render_path(path, color),
            ..acc
          ])
        }
      }
  }
}

fn equation_curve_colors(source: String) -> List(String) {
  let draw_section = case string.split_once(source, "fn draw(") {
    Ok(#(_, after_draw)) ->
      case string.split_once(after_draw, "\nfn ") {
        Ok(#(body, _)) -> body
        Error(Nil) -> after_draw
      }
    Error(Nil) -> source
  }
  image_path_colors(draw_section, "#89ddff")
}

fn render_tagged_paths(
  paths: List(Path),
  colors: List(String),
  default_color: String,
) -> List(render.RenderPath) {
  render_tagged_paths_loop(paths, colors, default_color, [])
  |> list.reverse
}

fn render_tagged_paths_loop(
  paths: List(Path),
  colors: List(String),
  default_color: String,
  acc: List(render.RenderPath),
) -> List(render.RenderPath) {
  case paths {
    [] -> acc
    [path, ..rest_paths] -> {
      let #(color, rest_colors) = case colors {
        [c, ..rest] -> #(c, rest)
        [] -> #(default_color, [])
      }
      render_tagged_paths_loop(rest_paths, rest_colors, default_color, [
        render.render_path(path, color),
        ..acc
      ])
    }
  }
}

fn image_path_colors(source: String, default_color: String) -> List(String) {
  string.split(source, "\n")
  |> list.filter_map(fn(line) {
    case string.starts_with(string.trim_start(line), "Path(") {
      False -> Error(Nil)
      True -> Ok(extract_hex_color(line, default_color))
    }
  })
}

fn extract_hex_color(line: String, default_color: String) -> String {
  case string.split_once(line, "// #") {
    Ok(#(_, rest)) -> {
      let hex = string.slice(string.trim(rest), 0, 6)
      case string.length(hex) == 6 && is_hex_string(hex) {
        True -> "#" <> hex
        False -> default_color
      }
    }
    Error(Nil) -> default_color
  }
}

fn is_hex_string(text: String) -> Bool {
  string.to_graphemes(text)
  |> list.all(fn(ch) { string.contains("0123456789abcdefABCDEF", ch) })
}

fn update_drawing(
  model: Model,
  source: String,
  reset_clock: Bool,
) -> #(Model, Effect(Msg)) {
  let argument_sliders = slider_values_for(source, model.argument_sliders)
  let selected_argument =
    selected_argument_for(argument_sliders, model.selected_argument)
  let model =
    Model(
      ..model,
      argument_sliders: argument_sliders,
      selected_argument: selected_argument,
      source: source,
    )
  let slider_values =
    list.map(argument_sliders, fn(slider) {
      let #(_, value) = slider
      value
    })
  case run_source(slider_values, source) {
    Ok(paths) -> {
      let is_equation_drawing =
        string.contains(source, "fn equation_coordinate_system()")
      let is_image_drawing =
        string.starts_with(source, "fn animator_image_outline()")
      let rendered = case is_image_drawing, is_equation_drawing {
        True, _ ->
          render_tagged_paths(
            paths,
            image_path_colors(source, "#f0e7d8"),
            "#f0e7d8",
          )
        False, True -> render_equation_paths(paths, source)
        False, False ->
          list.index_map(paths, fn(path, index) {
            render.render_path(path, segment_color(index))
          })
      }
      #(
        Model(..model, output: ""),
        effect.from(fn(_) {
          case reset_clock {
            True -> render.reset_clock()
            False -> Nil
          }
          render.set_drawing(rendered)
        }),
      )
    }
    Error(message) -> #(
      Model(..model, output: message),
      effect.from(fn(_) {
        render.reset_clock()
        render.set_drawing([])
      }),
    )
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode, view_drawing_controls(model)),
    ]),
    view_anim(model),
    view_new_drawing_dialog(model),
    view_drawing_action_dialog(model),
  ])
}

fn view_new_drawing_dialog(model: Model) -> Element(Msg) {
  case model.new_drawing_name {
    None -> element.none()
    Some(name) ->
      html.div([attr.class("drawing-dialog-backdrop")], [
        html.form(
          [
            attr.class("drawing-dialog"),
            attr.attribute("role", "dialog"),
            attr.attribute("aria-modal", "true"),
            attr.attribute("aria-labelledby", "new-drawing-title"),
            event.on_submit(fn(_) { CreateDrawing }),
          ],
          [
            html.h2([attr.id("new-drawing-title")], [
              html.text("Create a new drawing"),
            ]),
            html.label([attr.class("drawing-name-field")], [
              html.text("Name"),
              html.input([
                attr.type_("text"),
                attr.attribute("name", "name"),
                attr.attribute("autofocus", ""),
                attr.attribute("required", ""),
                attr.value(name),
                attr.attribute("aria-label", "Drawing name"),
                event.on_input(SetNewDrawingName),
              ]),
            ]),
            case model.new_drawing_error {
              "" -> element.none()
              message ->
                html.p(
                  [
                    attr.class("drawing-dialog-error"),
                    attr.attribute("role", "alert"),
                  ],
                  [html.text(message)],
                )
            },
            html.div([attr.class("drawing-dialog-actions")], [
              html.button(
                [
                  attr.class("icon-btn"),
                  attr.type_("button"),
                  event.on_click(CancelNewDrawing),
                ],
                [html.text("Cancel")],
              ),
              html.button(
                [
                  attr.class("icon-btn drawing-dialog-create"),
                  attr.type_("submit"),
                ],
                [html.text("Create")],
              ),
            ]),
          ],
        ),
      ])
  }
}

fn view_drawing_action_dialog(model: Model) -> Element(Msg) {
  case model.pending_drawing_action {
    None -> element.none()
    Some(action) -> {
      let #(title, description, button_label) = case action {
        DeleteDrawing(name) -> #(
          "Delete drawing",
          "Delete \""
            <> name
            <> "\"? The active drawing will switch to another saved drawing.",
          "Delete",
        )
        ResetDrawings -> #(
          "Reset drawings to defaults",
          "This removes custom drawings and restores all built-in drawings to their original versions.",
          "Reset to defaults",
        )
      }
      html.div([attr.class("drawing-dialog-backdrop")], [
        html.div(
          [
            attr.class("drawing-dialog"),
            attr.attribute("role", "dialog"),
            attr.attribute("aria-modal", "true"),
            attr.attribute("aria-labelledby", "drawing-action-title"),
          ],
          [
            html.h2([attr.id("drawing-action-title")], [html.text(title)]),
            html.p([attr.class("drawing-action-description")], [
              html.text(description),
            ]),
            case model.drawing_action_error {
              "" -> element.none()
              message ->
                html.p(
                  [
                    attr.class("drawing-dialog-error"),
                    attr.attribute("role", "alert"),
                  ],
                  [html.text(message)],
                )
            },
            html.div([attr.class("drawing-dialog-actions")], [
              html.button(
                [
                  attr.class("icon-btn"),
                  attr.type_("button"),
                  event.on_click(CancelDrawingAction),
                ],
                [html.text("Cancel")],
              ),
              html.button(
                [
                  attr.class("icon-btn drawing-dialog-delete"),
                  attr.type_("button"),
                  event.on_click(ConfirmDrawingAction),
                ],
                [html.text(button_label)],
              ),
            ]),
          ],
        ),
      ])
    }
  }
}

fn view_drawing_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("drawing-controls")], [
    html.select(
      [
        attr.class("drawing-select"),
        attr.attribute("data-test-id", "drawing-select"),
        attr.attribute("aria-label", "Select drawing"),
        attr.value(model.current_drawing),
        attr.property("value", json.string(model.current_drawing)),
        event.on_change(SelectDrawing),
      ],
      list.map(model.drawings, fn(drawing) {
        html.option(
          [
            attr.value(drawing.name),
            attr.selected(drawing.name == model.current_drawing),
          ],
          drawing.name,
        )
      })
        |> list.append([
          html.option(
            [
              attr.value(""),
              attr.selected(model.current_drawing == ""),
            ],
            "New drawing...",
          ),
          html.option(
            [
              attr.value(delete_drawing_option),
              attr.selected(False),
            ],
            "Delete current drawing...",
          ),
          html.option(
            [
              attr.value(reset_drawings_option),
              attr.selected(False),
            ],
            "Reset to defaults...",
          ),
        ]),
    ),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_equation_tools(model),
    view_reveal_code(model),
    html.canvas([
      attr.id("animation-canvas"),
      attr.class("canvas"),
      attr.attribute("aria-label", "Animated drawing preview"),
    ]),
    view_controls(model),
    case model.output {
      "" -> element.none()
      message -> html.pre([attr.class("output")], [html.text(message)])
    },
  ])
}

fn view_equation_tools(model: Model) -> Element(Msg) {
  let drawing_tab_class = case model.equation_tab_open || model.image_tab_open {
    True -> "equation-tab"
    False -> "equation-tab active"
  }
  let equation_tab_class = case model.equation_tab_open {
    True -> "equation-tab active"
    False -> "equation-tab"
  }
  let image_tab_class = case model.image_tab_open {
    True -> "equation-tab active"
    False -> "equation-tab"
  }
  html.div([attr.class("equation-tools")], [
    html.div([attr.class("equation-tabs")], [
      html.button(
        [
          attr.class(drawing_tab_class),
          attr.type_("button"),
          event.on_click(ShowDrawingTab),
        ],
        [html.text("Drawing")],
      ),
      html.button(
        [
          attr.class(equation_tab_class),
          attr.type_("button"),
          event.on_click(ShowEquationTab),
        ],
        [html.text("Equation")],
      ),
      html.button(
        [
          attr.class(image_tab_class),
          attr.type_("button"),
          event.on_click(ShowImageTab),
        ],
        [html.text("Image")],
      ),
    ]),
    case model.equation_tab_open, model.image_tab_open {
      True, False -> view_equation_panel(model)
      False, True -> view_image_panel(model)
      _, _ -> element.none()
    },
  ])
}

fn preview_equation_effect(source: String, x_range: Float) -> Effect(Msg) {
  effect.from(fn(dispatch) {
    equation.preview(source, equation_preview_canvas_id, x_range, fn(result) {
      dispatch(EquationPreviewed(result))
    })
  })
}

fn view_equation_panel(model: Model) -> Element(Msg) {
  let range_label =
    "x: [-"
    <> int.to_string(float.round(model.equation_x_range))
    <> ", "
    <> int.to_string(float.round(model.equation_x_range))
    <> "]"
  html.form(
    [
      attr.class("equation-panel"),
      event.on_submit(fn(_) { GenerateEquation }),
    ],
    [
      html.p([attr.class("equation-help")], [
        html.text(
          "Plot one or more equations (separated by ';'), e.g. y = sin(x); y = 0.2x^2 - 2. Supports sin, cos, tan, sqrt, abs, ln, log, exp, pi, e.",
        ),
      ]),
      html.input([
        attr.type_("text"),
        attr.class("equation-input"),
        attr.value(model.equation_input),
        attr.attribute("placeholder", "y = sin(x)"),
        attr.attribute("aria-label", "Equation in x"),
        event.on_input(SetEquation),
      ]),
      html.div([attr.class("equation-presets")], [
        view_equation_chip("y = sin(x)"),
        view_equation_chip("y = 0.2x^2 - 3"),
        view_equation_chip("y = tan(x)"),
        view_equation_chip("y = sin(x); y = cos(x)"),
      ]),
      html.div([attr.class("equation-preview-box")], [
        html.canvas([
          attr.id(equation_preview_canvas_id),
          attr.class("equation-preview-canvas"),
          attr.width(280),
          attr.height(280),
          attr.attribute("aria-label", "Live equation graph preview"),
        ]),
        html.div([attr.class("equation-zoom-bar")], [
          html.span([attr.class("equation-range-label")], [
            html.text(range_label),
          ]),
          html.div([attr.class("equation-zoom-buttons")], [
            html.button(
              [
                attr.class("image-mode-btn"),
                attr.type_("button"),
                attr.attribute("title", "Zoom in"),
                event.on_click(ZoomEquation(model.equation_x_range /. 1.5)),
              ],
              [html.text("+")],
            ),
            html.button(
              [
                attr.class("image-mode-btn"),
                attr.type_("button"),
                attr.attribute("title", "Reset view"),
                event.on_click(ZoomEquation(10.0)),
              ],
              [html.text("Reset")],
            ),
            html.button(
              [
                attr.class("image-mode-btn"),
                attr.type_("button"),
                attr.attribute("title", "Zoom out"),
                event.on_click(ZoomEquation(model.equation_x_range *. 1.5)),
              ],
              [html.text("−")],
            ),
          ]),
        ]),
      ]),
      case model.equation_error {
        "" -> element.none()
        message ->
          html.p(
            [
              attr.class("equation-error"),
              attr.attribute("role", "alert"),
            ],
            [html.text(message)],
          )
      },
      html.button(
        [
          attr.class("icon-btn equation-generate"),
          attr.type_("submit"),
        ],
        [html.text("Generate drawing...")],
      ),
    ],
  )
}

fn view_equation_chip(expr: String) -> Element(Msg) {
  html.button(
    [
      attr.class("equation-chip"),
      attr.type_("button"),
      event.on_click(PickEquationExample(expr)),
    ],
    [html.text(expr)],
  )
}

fn preview_image_effect(
  style: String,
  colored: Bool,
  detail: Int,
) -> Effect(Msg) {
  effect.from(fn(dispatch) {
    image.preview(
      image_file_input_id,
      image_preview_canvas_id,
      style,
      colored,
      detail,
      fn(result) { dispatch(ImagePreviewed(result)) },
    )
  })
}

fn view_image_panel(model: Model) -> Element(Msg) {
  let generate_attributes = [
    attr.class("icon-btn equation-generate"),
    attr.type_("button"),
    event.on_click(GenerateImage),
  ]
  let generate_attributes = case
    model.image_file_selected && !model.image_generating
  {
    True -> generate_attributes
    False -> list.append(generate_attributes, [attr.attribute("disabled", "")])
  }
  let preview_wrap_class = case model.image_file_selected {
    True -> "image-preview-wrap"
    False -> "image-preview-wrap hidden"
  }
  html.div([attr.class("equation-panel image-panel")], [
    html.p([attr.class("equation-help")], [
      html.text(
        "Upload a PNG, JPEG, WebP, or GIF (up to 10 MB). Choose Flow Sketch, Horizontal, or Vertical lines in Monochrome or Color.",
      ),
    ]),
    html.label([attr.class("image-upload-label")], [
      html.text("Choose an image"),
      html.input([
        attr.id(image_file_input_id),
        attr.type_("file"),
        attr.class("image-file-input"),
        attr.attribute("accept", "image/png,image/jpeg,image/webp,image/gif"),
        attr.attribute("aria-label", "Choose an image"),
        event.on_change(SetImageFile),
      ]),
    ]),
    html.div([attr.class("image-options")], [
      html.div([attr.class("image-option-group")], [
        html.span([attr.class("image-option-label")], [html.text("Style")]),
        html.div([attr.class("image-mode-buttons")], [
          view_image_toggle_button(
            model.image_style == "flow",
            SetImageStyle("flow"),
            "Flow Sketch",
          ),
          view_image_toggle_button(
            model.image_style == "horizontal",
            SetImageStyle("horizontal"),
            "Horizontal",
          ),
          view_image_toggle_button(
            model.image_style == "vertical",
            SetImageStyle("vertical"),
            "Vertical",
          ),
        ]),
      ]),
      html.div([attr.class("image-option-group")], [
        html.span([attr.class("image-option-label")], [html.text("Color")]),
        html.div([attr.class("image-mode-buttons")], [
          view_image_toggle_button(
            !model.image_colored,
            SetImageColored(False),
            "Monochrome",
          ),
          view_image_toggle_button(
            model.image_colored,
            SetImageColored(True),
            "Color",
          ),
        ]),
      ]),
      html.label([attr.class("image-option-group image-detail-control")], [
        html.div([attr.class("slider-heading")], [
          html.span([attr.class("image-option-label")], [html.text("Detail")]),
          html.span([attr.class("slider-value")], [
            html.text(int.to_string(model.image_detail) <> " / 5"),
          ]),
        ]),
        html.input([
          attr.type_("range"),
          attr.min("1"),
          attr.max("5"),
          attr.step("1"),
          attr.value(int.to_string(model.image_detail)),
          attr.attribute("aria-label", "Image tracing detail"),
          event.on_input(SetImageDetail),
        ]),
      ]),
    ]),
    html.div([attr.class(preview_wrap_class)], [
      html.canvas([
        attr.id(image_preview_canvas_id),
        attr.class("image-preview-canvas"),
        attr.width(220),
        attr.height(220),
        attr.attribute("aria-label", "Engraved image preview"),
      ]),
      case model.image_preview_status {
        "" -> element.none()
        status ->
          html.span([attr.class("image-preview-status")], [html.text(status)])
      },
    ]),
    case model.image_generating {
      True ->
        html.p([attr.class("equation-help")], [
          html.text("Tracing image..."),
        ])
      False -> element.none()
    },
    case model.image_error {
      "" -> element.none()
      message ->
        html.p(
          [
            attr.class("equation-error"),
            attr.attribute("role", "alert"),
          ],
          [html.text(message)],
        )
    },
    html.button(generate_attributes, [
      html.text(case model.image_generating {
        True -> "Tracing..."
        False -> "Trace and create drawing..."
      }),
    ]),
  ])
}

fn view_image_toggle_button(
  active: Bool,
  on_press: Msg,
  label: String,
) -> Element(Msg) {
  let class_name = case active {
    True -> "image-mode-btn active"
    False -> "image-mode-btn"
  }
  html.button(
    [
      attr.class(class_name),
      attr.type_("button"),
      event.on_click(on_press),
    ],
    [html.text(label)],
  )
}

fn view_controls(model: Model) -> Element(Msg) {
  let speed_label = case model.paused {
    True -> "Paused"
    False -> float.to_string(round_to_hundredths(model.speed)) <> "×"
  }
  let pause_icon = case model.paused {
    True -> "▶"
    False -> "⏸"
  }
  let pause_title = case model.paused {
    True -> "Resume animation"
    False -> "Pause animation"
  }
  html.div([attr.class("control-bar")], [
    html.div([attr.class("playback-controls")], [
      html.button(
        [
          attr.class("icon-btn"),
          attr.type_("button"),
          attr.attribute("title", "Restart animation"),
          attr.attribute("aria-label", "Restart animation"),
          event.on_click(RestartAnimation),
        ],
        [html.text("↺")],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.type_("button"),
          attr.attribute("title", pause_title),
          attr.attribute("aria-label", pause_title),
          event.on_click(TogglePause),
        ],
        [html.text(pause_icon)],
      ),
    ]),
    view_argument_slider(model),
    html.label([attr.class("slider-control")], [
      html.div([attr.class("slider-heading")], [
        html.span([attr.class("slider-label")], [html.text("Speed")]),
        html.span([attr.class("slider-value")], [html.text(speed_label)]),
      ]),
      html.input([
        attr.type_("range"),
        attr.min("-10"),
        attr.max("10"),
        attr.step("0.1"),
        attr.value(float.to_string(model.speed)),
        attr.attribute("data-test-id", "speed-slider"),
        attr.attribute("aria-label", "Animation speed"),
        event.on_input(SetSpeedSlider),
      ]),
    ]),
  ])
}

fn view_argument_slider(model: Model) -> Element(Msg) {
  case model.argument_sliders {
    [] -> element.none()
    [#(_, first_value), ..] -> {
      let selected_argument =
        selected_argument_for(model.argument_sliders, model.selected_argument)
      let selected_value = case
        slider_value(model.argument_sliders, selected_argument)
      {
        Some(value) -> value
        None -> first_value
      }
      html.div([attr.class("slider-control")], [
        html.div([attr.class("slider-heading")], [
          html.select(
            [
              attr.class("drawing-select"),
              attr.attribute("aria-label", "Select draw argument"),
              event.on_change(SelectArgument),
            ],
            list.map(model.argument_sliders, fn(slider) {
              let #(name, _) = slider
              html.option(
                [
                  attr.value(name),
                  attr.selected(name == selected_argument),
                ],
                name,
              )
            }),
          ),
          html.span([attr.class("slider-value")], [
            html.text(int.to_string(selected_value)),
          ]),
        ]),
        html.input([
          attr.type_("range"),
          attr.min("0"),
          attr.max("100"),
          attr.step("1"),
          attr.value(int.to_string(selected_value)),
          attr.attribute("data-test-id", "shape-slider"),
          attr.attribute("aria-label", "Slider for " <> selected_argument),
          event.on_input(SetArgumentSlider),
        ]),
      ])
    }
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
