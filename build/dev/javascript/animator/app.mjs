//# sourceMappingURL=app.mjs.map
import * as $glance from "../glance/glance.mjs";
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $equation from "./equation.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $image from "./image.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src\\app.gleam";

export class Drawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const Drawing$Drawing = (name, source) => new Drawing(name, source);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;

export class DeleteDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const DrawingAction$DeleteDrawing = ($0) => new DeleteDrawing($0);
export const DrawingAction$isDeleteDrawing = (value) =>
  value instanceof DeleteDrawing;
export const DrawingAction$DeleteDrawing$0 = (value) => value[0];

export class ResetDrawings extends $CustomType {}
export const DrawingAction$ResetDrawings$const = new ResetDrawings();
export const DrawingAction$ResetDrawings = () =>
  DrawingAction$ResetDrawings$const;
export const DrawingAction$isResetDrawings = (value) =>
  value instanceof ResetDrawings;

export class Model extends $CustomType {
  constructor(source, code_open, drawings, deleted_starter_drawings, current_drawing, argument_sliders, selected_argument, speed, paused, new_drawing_name, pending_drawing_source, new_drawing_error, pending_drawing_action, drawing_action_error, equation_tab_open, image_tab_open, equation_input, equation_x_range, equation_error, image_file_selected, image_style, image_colored, image_detail, image_preview_status, image_generating, image_error, output) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.drawings = drawings;
    this.deleted_starter_drawings = deleted_starter_drawings;
    this.current_drawing = current_drawing;
    this.argument_sliders = argument_sliders;
    this.selected_argument = selected_argument;
    this.speed = speed;
    this.paused = paused;
    this.new_drawing_name = new_drawing_name;
    this.pending_drawing_source = pending_drawing_source;
    this.new_drawing_error = new_drawing_error;
    this.pending_drawing_action = pending_drawing_action;
    this.drawing_action_error = drawing_action_error;
    this.equation_tab_open = equation_tab_open;
    this.image_tab_open = image_tab_open;
    this.equation_input = equation_input;
    this.equation_x_range = equation_x_range;
    this.equation_error = equation_error;
    this.image_file_selected = image_file_selected;
    this.image_style = image_style;
    this.image_colored = image_colored;
    this.image_detail = image_detail;
    this.image_preview_status = image_preview_status;
    this.image_generating = image_generating;
    this.image_error = image_error;
    this.output = output;
  }
}
export const Model$Model = (source, code_open, drawings, deleted_starter_drawings, current_drawing, argument_sliders, selected_argument, speed, paused, new_drawing_name, pending_drawing_source, new_drawing_error, pending_drawing_action, drawing_action_error, equation_tab_open, image_tab_open, equation_input, equation_x_range, equation_error, image_file_selected, image_style, image_colored, image_detail, image_preview_status, image_generating, image_error, output) =>
  new Model(source,
  code_open,
  drawings,
  deleted_starter_drawings,
  current_drawing,
  argument_sliders,
  selected_argument,
  speed,
  paused,
  new_drawing_name,
  pending_drawing_source,
  new_drawing_error,
  pending_drawing_action,
  drawing_action_error,
  equation_tab_open,
  image_tab_open,
  equation_input,
  equation_x_range,
  equation_error,
  image_file_selected,
  image_style,
  image_colored,
  image_detail,
  image_preview_status,
  image_generating,
  image_error,
  output);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$2 = (value) => value.drawings;
export const Model$Model$deleted_starter_drawings = (value) =>
  value.deleted_starter_drawings;
export const Model$Model$3 = (value) => value.deleted_starter_drawings;
export const Model$Model$current_drawing = (value) => value.current_drawing;
export const Model$Model$4 = (value) => value.current_drawing;
export const Model$Model$argument_sliders = (value) => value.argument_sliders;
export const Model$Model$5 = (value) => value.argument_sliders;
export const Model$Model$selected_argument = (value) => value.selected_argument;
export const Model$Model$6 = (value) => value.selected_argument;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$7 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$8 = (value) => value.paused;
export const Model$Model$new_drawing_name = (value) => value.new_drawing_name;
export const Model$Model$9 = (value) => value.new_drawing_name;
export const Model$Model$pending_drawing_source = (value) =>
  value.pending_drawing_source;
export const Model$Model$10 = (value) => value.pending_drawing_source;
export const Model$Model$new_drawing_error = (value) => value.new_drawing_error;
export const Model$Model$11 = (value) => value.new_drawing_error;
export const Model$Model$pending_drawing_action = (value) =>
  value.pending_drawing_action;
export const Model$Model$12 = (value) => value.pending_drawing_action;
export const Model$Model$drawing_action_error = (value) =>
  value.drawing_action_error;
export const Model$Model$13 = (value) => value.drawing_action_error;
export const Model$Model$equation_tab_open = (value) => value.equation_tab_open;
export const Model$Model$14 = (value) => value.equation_tab_open;
export const Model$Model$image_tab_open = (value) => value.image_tab_open;
export const Model$Model$15 = (value) => value.image_tab_open;
export const Model$Model$equation_input = (value) => value.equation_input;
export const Model$Model$16 = (value) => value.equation_input;
export const Model$Model$equation_x_range = (value) => value.equation_x_range;
export const Model$Model$17 = (value) => value.equation_x_range;
export const Model$Model$equation_error = (value) => value.equation_error;
export const Model$Model$18 = (value) => value.equation_error;
export const Model$Model$image_file_selected = (value) =>
  value.image_file_selected;
export const Model$Model$19 = (value) => value.image_file_selected;
export const Model$Model$image_style = (value) => value.image_style;
export const Model$Model$20 = (value) => value.image_style;
export const Model$Model$image_colored = (value) => value.image_colored;
export const Model$Model$21 = (value) => value.image_colored;
export const Model$Model$image_detail = (value) => value.image_detail;
export const Model$Model$22 = (value) => value.image_detail;
export const Model$Model$image_preview_status = (value) =>
  value.image_preview_status;
export const Model$Model$23 = (value) => value.image_preview_status;
export const Model$Model$image_generating = (value) => value.image_generating;
export const Model$Model$24 = (value) => value.image_generating;
export const Model$Model$image_error = (value) => value.image_error;
export const Model$Model$25 = (value) => value.image_error;
export const Model$Model$output = (value) => value.output;
export const Model$Model$26 = (value) => value.output;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetArgumentSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetArgumentSlider = ($0) => new SetArgumentSlider($0);
export const Msg$isSetArgumentSlider = (value) =>
  value instanceof SetArgumentSlider;
export const Msg$SetArgumentSlider$0 = (value) => value[0];

export class SelectArgument extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectArgument = ($0) => new SelectArgument($0);
export const Msg$isSelectArgument = (value) => value instanceof SelectArgument;
export const Msg$SelectArgument$0 = (value) => value[0];

export class SetSpeedSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeedSlider = ($0) => new SetSpeedSlider($0);
export const Msg$isSetSpeedSlider = (value) => value instanceof SetSpeedSlider;
export const Msg$SetSpeedSlider$0 = (value) => value[0];

export class TogglePause extends $CustomType {}
export const Msg$TogglePause$const = new TogglePause();
export const Msg$TogglePause = () => Msg$TogglePause$const;
export const Msg$isTogglePause = (value) => value instanceof TogglePause;

export class RestartAnimation extends $CustomType {}
export const Msg$RestartAnimation$const = new RestartAnimation();
export const Msg$RestartAnimation = () => Msg$RestartAnimation$const;
export const Msg$isRestartAnimation = (value) =>
  value instanceof RestartAnimation;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetNewDrawingName extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetNewDrawingName = ($0) => new SetNewDrawingName($0);
export const Msg$isSetNewDrawingName = (value) =>
  value instanceof SetNewDrawingName;
export const Msg$SetNewDrawingName$0 = (value) => value[0];

export class CreateDrawing extends $CustomType {}
export const Msg$CreateDrawing$const = new CreateDrawing();
export const Msg$CreateDrawing = () => Msg$CreateDrawing$const;
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;

export class CancelNewDrawing extends $CustomType {}
export const Msg$CancelNewDrawing$const = new CancelNewDrawing();
export const Msg$CancelNewDrawing = () => Msg$CancelNewDrawing$const;
export const Msg$isCancelNewDrawing = (value) =>
  value instanceof CancelNewDrawing;

export class ConfirmDrawingAction extends $CustomType {}
export const Msg$ConfirmDrawingAction$const = new ConfirmDrawingAction();
export const Msg$ConfirmDrawingAction = () => Msg$ConfirmDrawingAction$const;
export const Msg$isConfirmDrawingAction = (value) =>
  value instanceof ConfirmDrawingAction;

export class CancelDrawingAction extends $CustomType {}
export const Msg$CancelDrawingAction$const = new CancelDrawingAction();
export const Msg$CancelDrawingAction = () => Msg$CancelDrawingAction$const;
export const Msg$isCancelDrawingAction = (value) =>
  value instanceof CancelDrawingAction;

export class ShowDrawingTab extends $CustomType {}
export const Msg$ShowDrawingTab$const = new ShowDrawingTab();
export const Msg$ShowDrawingTab = () => Msg$ShowDrawingTab$const;
export const Msg$isShowDrawingTab = (value) => value instanceof ShowDrawingTab;

export class ShowEquationTab extends $CustomType {}
export const Msg$ShowEquationTab$const = new ShowEquationTab();
export const Msg$ShowEquationTab = () => Msg$ShowEquationTab$const;
export const Msg$isShowEquationTab = (value) =>
  value instanceof ShowEquationTab;

export class ShowImageTab extends $CustomType {}
export const Msg$ShowImageTab$const = new ShowImageTab();
export const Msg$ShowImageTab = () => Msg$ShowImageTab$const;
export const Msg$isShowImageTab = (value) => value instanceof ShowImageTab;

export class SetEquation extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetEquation = ($0) => new SetEquation($0);
export const Msg$isSetEquation = (value) => value instanceof SetEquation;
export const Msg$SetEquation$0 = (value) => value[0];

export class ZoomEquation extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ZoomEquation = ($0) => new ZoomEquation($0);
export const Msg$isZoomEquation = (value) => value instanceof ZoomEquation;
export const Msg$ZoomEquation$0 = (value) => value[0];

export class PickEquationExample extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$PickEquationExample = ($0) => new PickEquationExample($0);
export const Msg$isPickEquationExample = (value) =>
  value instanceof PickEquationExample;
export const Msg$PickEquationExample$0 = (value) => value[0];

export class EquationPreviewed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$EquationPreviewed = ($0) => new EquationPreviewed($0);
export const Msg$isEquationPreviewed = (value) =>
  value instanceof EquationPreviewed;
export const Msg$EquationPreviewed$0 = (value) => value[0];

export class GenerateEquation extends $CustomType {}
export const Msg$GenerateEquation$const = new GenerateEquation();
export const Msg$GenerateEquation = () => Msg$GenerateEquation$const;
export const Msg$isGenerateEquation = (value) =>
  value instanceof GenerateEquation;

export class SetImageFile extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetImageFile = ($0) => new SetImageFile($0);
export const Msg$isSetImageFile = (value) => value instanceof SetImageFile;
export const Msg$SetImageFile$0 = (value) => value[0];

export class SetImageStyle extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetImageStyle = ($0) => new SetImageStyle($0);
export const Msg$isSetImageStyle = (value) => value instanceof SetImageStyle;
export const Msg$SetImageStyle$0 = (value) => value[0];

export class SetImageColored extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetImageColored = ($0) => new SetImageColored($0);
export const Msg$isSetImageColored = (value) =>
  value instanceof SetImageColored;
export const Msg$SetImageColored$0 = (value) => value[0];

export class SetImageDetail extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetImageDetail = ($0) => new SetImageDetail($0);
export const Msg$isSetImageDetail = (value) => value instanceof SetImageDetail;
export const Msg$SetImageDetail$0 = (value) => value[0];

export class ImagePreviewed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ImagePreviewed = ($0) => new ImagePreviewed($0);
export const Msg$isImagePreviewed = (value) => value instanceof ImagePreviewed;
export const Msg$ImagePreviewed$0 = (value) => value[0];

export class GenerateImage extends $CustomType {}
export const Msg$GenerateImage$const = new GenerateImage();
export const Msg$GenerateImage = () => Msg$GenerateImage$const;
export const Msg$isGenerateImage = (value) => value instanceof GenerateImage;

export class ImageGenerated extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ImageGenerated = ($0) => new ImageGenerated($0);
export const Msg$isImageGenerated = (value) => value instanceof ImageGenerated;
export const Msg$ImageGenerated$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const current_drawing_storage_key = "animator.current-drawing";

const drawings_storage_key = "animator.saved-drawings";

const deleted_starter_drawings_storage_key = "animator.deleted-starter-drawings";

const image_file_input_id = "animator-image-file";

const image_preview_canvas_id = "animator-image-preview";

const equation_preview_canvas_id = "animator-equation-preview";

const reset_drawings_option = "__animator_reset_drawings__";

const delete_drawing_option = "__animator_delete_current_drawing__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function first_slider_name(sliders) {
  if (sliders instanceof $Empty) {
    return "";
  } else {
    let name = sliders.head[0];
    return name;
  }
}

function slider_value(loop$sliders, loop$name) {
  while (true) {
    let sliders = loop$sliders;
    let name = loop$name;
    if (sliders instanceof $Empty) {
      return Option$None$const;
    } else {
      let rest = sliders.tail;
      let slider_name = sliders.head[0];
      let value = sliders.head[1];
      let $ = slider_name === name;
      if ($) {
        return new Some(value);
      } else {
        loop$sliders = rest;
        loop$name = name;
      }
    }
  }
}

function draw_argument_names(source) {
  let $ = $glance.module(source);
  if ($ instanceof Ok) {
    let module = $[0];
    let $1 = $list.filter(
      module.functions,
      (definition) => { return definition.definition.name === "draw"; },
    );
    if ($1 instanceof $Empty) {
      return new Some($List$Empty$const);
    } else {
      let definition = $1.head;
      let function$ = definition.definition;
      return new Some(
        $list.map(
          function$.parameters,
          (parameter) => {
            let $2 = parameter.name;
            if ($2 instanceof $glance.Named) {
              let name = $2[0];
              return name;
            } else {
              let name = $2[0];
              return "_" + name;
            }
          },
        ),
      );
    }
  } else {
    return Option$None$const;
  }
}

function slider_values_for(source, previous) {
  let $ = draw_argument_names(source);
  if ($ instanceof Some) {
    let names = $[0];
    return $list.map(
      names,
      (name) => {
        let _block;
        let $1 = slider_value(previous, name);
        if ($1 instanceof Some) {
          let value = $1[0];
          _block = value;
        } else {
          _block = 10;
        }
        let value = _block;
        return [name, value];
      },
    );
  } else {
    return previous;
  }
}

function first_drawing(drawings) {
  if (drawings instanceof $Empty) {
    return new Drawing("untitled", default_code);
  } else {
    let drawing = drawings.head;
    return drawing;
  }
}

function find_drawing(loop$drawings, loop$name) {
  while (true) {
    let drawings = loop$drawings;
    let name = loop$name;
    if (drawings instanceof $Empty) {
      return Option$None$const;
    } else {
      let drawing = drawings.head;
      let rest = drawings.tail;
      let $ = drawing.name === name;
      if ($) {
        return new Some(drawing);
      } else {
        loop$drawings = rest;
        loop$name = name;
      }
    }
  }
}

function load_current_drawing(drawings) {
  let $ = $data.storage_get(current_drawing_storage_key);
  if ($ instanceof Ok) {
    let name = $[0];
    let $1 = find_drawing(drawings, name);
    if ($1 instanceof Some) {
      let drawing = $1[0];
      return drawing;
    } else {
      return first_drawing(drawings);
    }
  } else {
    return first_drawing(drawings);
  }
}

function drawing_decoder() {
  return $decode.list(
    $decode.field(
      "name",
      $decode.string,
      (name) => {
        return $decode.field(
          "source",
          $decode.string,
          (source) => { return $decode.success(new Drawing(name, source)); },
        );
      },
    ),
  );
}

function starter_drawings() {
  return $list.map(
    $examples.all,
    (drawing) => {
      let name = drawing[0];
      let source = drawing[1];
      return new Drawing(name, source);
    },
  );
}

function load_drawings(deleted_starter_drawings) {
  let starter_drawings$1 = $list.filter(
    starter_drawings(),
    (drawing) => {
      return !$list.contains(deleted_starter_drawings, drawing.name);
    },
  );
  let $ = $data.storage_get(drawings_storage_key);
  if ($ instanceof Ok) {
    let stored = $[0];
    let $1 = $json.parse(stored, drawing_decoder());
    if ($1 instanceof Ok) {
      let stored_drawings = $1[0];
      let drawings = $list.filter(
        stored_drawings,
        (drawing) => {
          return !$list.contains(deleted_starter_drawings, drawing.name);
        },
      );
      return $list.fold(
        starter_drawings$1,
        drawings,
        (saved, starter) => {
          let $2 = find_drawing(saved, starter.name);
          if ($2 instanceof Some) {
            return saved;
          } else {
            return $list.append(saved, listPrepend(starter, $List$Empty$const));
          }
        },
      );
    } else {
      return starter_drawings$1;
    }
  } else {
    return starter_drawings$1;
  }
}

function load_deleted_starter_drawings() {
  let $ = $data.storage_get(deleted_starter_drawings_storage_key);
  if ($ instanceof Ok) {
    let stored = $[0];
    let $1 = $json.parse(stored, $decode.list($decode.string));
    if ($1 instanceof Ok) {
      let names = $1[0];
      return names;
    } else {
      return $List$Empty$const;
    }
  } else {
    return $List$Empty$const;
  }
}

export function init(_) {
  let deleted_starter_drawings = load_deleted_starter_drawings();
  let drawings = load_drawings(deleted_starter_drawings);
  let initial_drawing = load_current_drawing(drawings);
  let argument_sliders = slider_values_for(
    initial_drawing.source,
    $List$Empty$const,
  );
  return [
    new Model(
      initial_drawing.source,
      true,
      drawings,
      deleted_starter_drawings,
      initial_drawing.name,
      argument_sliders,
      first_slider_name(argument_sliders),
      1.0,
      false,
      Option$None$const,
      Option$None$const,
      "",
      Option$None$const,
      "",
      false,
      false,
      "y = sin(x)",
      10.0,
      "",
      false,
      "flow",
      false,
      3,
      "",
      false,
      "",
      "",
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(
          initial_drawing.source,
          (var0) => { return new SetCode(var0); },
        ),
        listPrepend(
          $effect.from((_) => { return $render.set_speed(1.0); }),
          listPrepend(
            $effect.from(
              (dispatch) => {
                return dispatch(new SetCode(initial_drawing.source));
              },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
}

function persist_drawings(drawings) {
  let _block;
  let _pipe = $json.array(
    drawings,
    (drawing) => {
      return $json.object(
        listPrepend(
          ["name", $json.string(drawing.name)],
          listPrepend(
            ["source", $json.string(drawing.source)],
            $List$Empty$const,
          ),
        ),
      );
    },
  );
  _block = $json.to_string(_pipe);
  let stored = _block;
  return $data.storage_set(drawings_storage_key, stored);
}

function persist_deleted_starter_drawings(names) {
  let _block;
  let _pipe = $json.array(names, (name) => { return $json.string(name); });
  _block = $json.to_string(_pipe);
  let stored = _block;
  return $data.storage_set(deleted_starter_drawings_storage_key, stored);
}

function upsert_drawing(drawings, name, source) {
  if (drawings instanceof $Empty) {
    return listPrepend(new Drawing(name, source), $List$Empty$const);
  } else {
    let drawing = drawings.head;
    let rest = drawings.tail;
    let $ = drawing.name === name;
    if ($) {
      return listPrepend(new Drawing(name, source), rest);
    } else {
      return listPrepend(drawing, upsert_drawing(rest, name, source));
    }
  }
}

function selected_argument_for(sliders, preferred) {
  let $ = slider_value(sliders, preferred);
  if ($ instanceof Some) {
    return preferred;
  } else {
    return first_slider_name(sliders);
  }
}

function set_slider_value(sliders, name, value) {
  return $list.map(
    sliders,
    (slider) => {
      let slider_name = slider[0];
      let current = slider[1];
      let $ = slider_name === name;
      if ($) {
        return [slider_name, value];
      } else {
        return [slider_name, current];
      }
    },
  );
}

function run_source(slider_values, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(slider_values, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function round_to_hundredths(value) {
  return $int.to_float($float.round(value * 100.0)) / 100.0;
}

function parse_speed(value) {
  let $ = $int.parse(value);
  if ($ instanceof Ok) {
    let speed = $[0];
    return new Ok($int.to_float(speed));
  } else {
    return $float.parse(value);
  }
}

function segment_color(index) {
  let $ = index % 6;
  if ($ === 0) {
    return "#89ddff";
  } else if ($ === 1) {
    return "#c792ea";
  } else if ($ === 2) {
    return "#f78c6c";
  } else if ($ === 3) {
    return "#c3e88d";
  } else if ($ === 4) {
    return "#ffcb6b";
  } else {
    return "#82aaff";
  }
}

function render_equation_paths_loop(
  loop$paths,
  loop$coord_remaining,
  loop$curve_colors,
  loop$acc
) {
  while (true) {
    let paths = loop$paths;
    let coord_remaining = loop$coord_remaining;
    let curve_colors = loop$curve_colors;
    let acc = loop$acc;
    if (paths instanceof $Empty) {
      return acc;
    } else {
      let path = paths.head;
      let rest_paths = paths.tail;
      let $ = coord_remaining > 0;
      if ($) {
        let _block;
        let $1 = path.thickness === 1.0;
        if ($1) {
          _block = "#344052";
        } else {
          let $2 = path.thickness === 3.0;
          if ($2) {
            _block = "#93a4bd";
          } else {
            _block = "#8a9bb5";
          }
        }
        let color = _block;
        loop$paths = rest_paths;
        loop$coord_remaining = coord_remaining - 1;
        loop$curve_colors = curve_colors;
        loop$acc = listPrepend($render.render_path(path, color), acc);
      } else {
        let _block;
        if (curve_colors instanceof $Empty) {
          _block = ["#89ddff", $List$Empty$const];
        } else {
          let c = curve_colors.head;
          let rest = curve_colors.tail;
          _block = [c, rest];
        }
        let $1 = _block;
        let color = $1[0];
        let next_colors = $1[1];
        loop$paths = rest_paths;
        loop$coord_remaining = 0;
        loop$curve_colors = next_colors;
        loop$acc = listPrepend($render.render_path(path, color), acc);
      }
    }
  }
}

function is_hex_string(text) {
  let _pipe = $string.to_graphemes(text);
  return $list.all(
    _pipe,
    (ch) => { return $string.contains("0123456789abcdefABCDEF", ch); },
  );
}

function extract_hex_color(line, default_color) {
  let $ = $string.split_once(line, "// #");
  if ($ instanceof Ok) {
    let rest = $[0][1];
    let hex = $string.slice($string.trim(rest), 0, 6);
    let $1 = ($string.length(hex) === 6) && is_hex_string(hex);
    if ($1) {
      return "#" + hex;
    } else {
      return default_color;
    }
  } else {
    return default_color;
  }
}

function image_path_colors(source, default_color) {
  let _pipe = $string.split(source, "\n");
  return $list.filter_map(
    _pipe,
    (line) => {
      let $ = $string.starts_with($string.trim_start(line), "Path(");
      if ($) {
        return new Ok(extract_hex_color(line, default_color));
      } else {
        return new Error(undefined);
      }
    },
  );
}

function equation_curve_colors(source) {
  let _block;
  let $ = $string.split_once(source, "fn draw(");
  if ($ instanceof Ok) {
    let after_draw = $[0][1];
    let $1 = $string.split_once(after_draw, "\nfn ");
    if ($1 instanceof Ok) {
      let body = $1[0][0];
      _block = body;
    } else {
      _block = after_draw;
    }
  } else {
    _block = source;
  }
  let draw_section = _block;
  return image_path_colors(draw_section, "#89ddff");
}

function render_equation_paths(paths, source) {
  let curve_colors = equation_curve_colors(source);
  let coord_count = $int.max(
    0,
    $list.length(paths) - $list.length(curve_colors),
  );
  let _pipe = render_equation_paths_loop(
    paths,
    coord_count,
    curve_colors,
    $List$Empty$const,
  );
  return $list.reverse(_pipe);
}

function render_tagged_paths_loop(
  loop$paths,
  loop$colors,
  loop$default_color,
  loop$acc
) {
  while (true) {
    let paths = loop$paths;
    let colors = loop$colors;
    let default_color = loop$default_color;
    let acc = loop$acc;
    if (paths instanceof $Empty) {
      return acc;
    } else {
      let path = paths.head;
      let rest_paths = paths.tail;
      let _block;
      if (colors instanceof $Empty) {
        _block = [default_color, $List$Empty$const];
      } else {
        let c = colors.head;
        let rest = colors.tail;
        _block = [c, rest];
      }
      let $ = _block;
      let color = $[0];
      let rest_colors = $[1];
      loop$paths = rest_paths;
      loop$colors = rest_colors;
      loop$default_color = default_color;
      loop$acc = listPrepend($render.render_path(path, color), acc);
    }
  }
}

function render_tagged_paths(paths, colors, default_color) {
  let _pipe = render_tagged_paths_loop(
    paths,
    colors,
    default_color,
    $List$Empty$const,
  );
  return $list.reverse(_pipe);
}

function update_drawing(model, source, reset_clock) {
  let argument_sliders = slider_values_for(source, model.argument_sliders);
  let selected_argument = selected_argument_for(
    argument_sliders,
    model.selected_argument,
  );
  let model$1 = new Model(
    source,
    model.code_open,
    model.drawings,
    model.deleted_starter_drawings,
    model.current_drawing,
    argument_sliders,
    selected_argument,
    model.speed,
    model.paused,
    model.new_drawing_name,
    model.pending_drawing_source,
    model.new_drawing_error,
    model.pending_drawing_action,
    model.drawing_action_error,
    model.equation_tab_open,
    model.image_tab_open,
    model.equation_input,
    model.equation_x_range,
    model.equation_error,
    model.image_file_selected,
    model.image_style,
    model.image_colored,
    model.image_detail,
    model.image_preview_status,
    model.image_generating,
    model.image_error,
    model.output,
  );
  let slider_values = $list.map(
    argument_sliders,
    (slider) => {
      let value = slider[1];
      return value;
    },
  );
  let $ = run_source(slider_values, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    let is_equation_drawing = $string.contains(
      source,
      "fn equation_coordinate_system()",
    );
    let is_image_drawing = $string.starts_with(
      source,
      "fn animator_image_outline()",
    );
    let _block;
    if (is_image_drawing) {
      _block = render_tagged_paths(
        paths,
        image_path_colors(source, "#f0e7d8"),
        "#f0e7d8",
      );
    } else if (is_equation_drawing) {
      _block = render_equation_paths(paths, source);
    } else {
      _block = $list.index_map(
        paths,
        (path, index) => {
          return $render.render_path(path, segment_color(index));
        },
      );
    }
    let rendered = _block;
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        model$1.drawings,
        model$1.deleted_starter_drawings,
        model$1.current_drawing,
        model$1.argument_sliders,
        model$1.selected_argument,
        model$1.speed,
        model$1.paused,
        model$1.new_drawing_name,
        model$1.pending_drawing_source,
        model$1.new_drawing_error,
        model$1.pending_drawing_action,
        model$1.drawing_action_error,
        model$1.equation_tab_open,
        model$1.image_tab_open,
        model$1.equation_input,
        model$1.equation_x_range,
        model$1.equation_error,
        model$1.image_file_selected,
        model$1.image_style,
        model$1.image_colored,
        model$1.image_detail,
        model$1.image_preview_status,
        model$1.image_generating,
        model$1.image_error,
        "",
      ),
      $effect.from(
        (_) => {
          if (reset_clock) {
            $render.reset_clock();
          } else {
            undefined;
          }
          return $render.set_drawing(rendered);
        },
      ),
    ];
  } else {
    let message = $[0];
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        model$1.drawings,
        model$1.deleted_starter_drawings,
        model$1.current_drawing,
        model$1.argument_sliders,
        model$1.selected_argument,
        model$1.speed,
        model$1.paused,
        model$1.new_drawing_name,
        model$1.pending_drawing_source,
        model$1.new_drawing_error,
        model$1.pending_drawing_action,
        model$1.drawing_action_error,
        model$1.equation_tab_open,
        model$1.image_tab_open,
        model$1.equation_input,
        model$1.equation_x_range,
        model$1.equation_error,
        model$1.image_file_selected,
        model$1.image_style,
        model$1.image_colored,
        model$1.image_detail,
        model$1.image_preview_status,
        model$1.image_generating,
        model$1.image_error,
        message,
      ),
      $effect.from(
        (_) => {
          $render.reset_clock();
          return $render.set_drawing($List$Empty$const);
        },
      ),
    ];
  }
}

function preview_image_effect(style, colored, detail) {
  return $effect.from(
    (dispatch) => {
      return $image.preview(
        image_file_input_id,
        image_preview_canvas_id,
        style,
        colored,
        detail,
        (result) => { return dispatch(new ImagePreviewed(result)); },
      );
    },
  );
}

function preview_equation_effect(source, x_range) {
  return $effect.from(
    (dispatch) => {
      return $equation.preview(
        source,
        equation_preview_canvas_id,
        x_range,
        (result) => { return dispatch(new EquationPreviewed(result)); },
      );
    },
  );
}

function reset_drawings(model) {
  let drawings = starter_drawings();
  let selected = first_drawing(drawings);
  persist_drawings(drawings);
  persist_deleted_starter_drawings($List$Empty$const);
  $data.storage_set(current_drawing_storage_key, selected.name);
  let next_model = new Model(
    model.source,
    model.code_open,
    drawings,
    $List$Empty$const,
    selected.name,
    model.argument_sliders,
    model.selected_argument,
    model.speed,
    model.paused,
    model.new_drawing_name,
    model.pending_drawing_source,
    model.new_drawing_error,
    Option$None$const,
    "",
    model.equation_tab_open,
    model.image_tab_open,
    model.equation_input,
    model.equation_x_range,
    model.equation_error,
    model.image_file_selected,
    model.image_style,
    model.image_colored,
    model.image_detail,
    model.image_preview_status,
    model.image_generating,
    model.image_error,
    model.output,
  );
  let $ = update_drawing(next_model, selected.source, true);
  let updated = $[0];
  let drawing_effect = $[1];
  return [
    updated,
    $effect.batch(
      listPrepend(
        $editor.mount(selected.source, (var0) => { return new SetCode(var0); }),
        listPrepend(drawing_effect, $List$Empty$const),
      ),
    ),
  ];
}

function is_starter_drawing(name) {
  return $list.any(
    $examples.all,
    (example) => {
      let starter_name = example[0];
      return starter_name === name;
    },
  );
}

function delete_drawing(model, name) {
  let drawings = upsert_drawing(
    model.drawings,
    model.current_drawing,
    model.source,
  );
  let remaining = $list.filter(
    drawings,
    (drawing) => { return drawing.name !== name; },
  );
  let $ = find_drawing(drawings, name);
  if ($ instanceof Some) {
    let $1 = remaining instanceof $Empty;
    if ($1) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          "You can't delete the only drawing. Reset to defaults to restore starter drawings.",
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.none(),
      ];
    } else {
      let _block;
      let $2 = is_starter_drawing(name) && !$list.contains(
        model.deleted_starter_drawings,
        name,
      );
      if ($2) {
        _block = listPrepend(name, model.deleted_starter_drawings);
      } else {
        _block = model.deleted_starter_drawings;
      }
      let deleted_starter_drawings = _block;
      let selected = first_drawing(remaining);
      persist_drawings(remaining);
      persist_deleted_starter_drawings(deleted_starter_drawings);
      $data.storage_set(current_drawing_storage_key, selected.name);
      let next_model = new Model(
        model.source,
        model.code_open,
        remaining,
        deleted_starter_drawings,
        selected.name,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        Option$None$const,
        "",
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      );
      let $3 = update_drawing(next_model, selected.source, true);
      let updated = $3[0];
      let drawing_effect = $3[1];
      return [
        updated,
        $effect.batch(
          listPrepend(
            $editor.mount(
              selected.source,
              (var0) => { return new SetCode(var0); },
            ),
            listPrepend(drawing_effect, $List$Empty$const),
          ),
        ),
      ];
    }
  } else {
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        Option$None$const,
        "",
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        "That drawing was not found.",
      ),
      $effect.none(),
    ];
  }
}

function create_drawing(model, name) {
  if (name === "") {
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        "Enter a name for the drawing.",
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      $effect.none(),
    ];
  } else {
    let $ = (name === delete_drawing_option) || (name === reset_drawings_option);
    if ($) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          "That name is reserved.",
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.none(),
      ];
    } else {
      let $1 = find_drawing(model.drawings, name);
      if ($1 instanceof Some) {
        return [
          new Model(
            model.source,
            model.code_open,
            model.drawings,
            model.deleted_starter_drawings,
            model.current_drawing,
            model.argument_sliders,
            model.selected_argument,
            model.speed,
            model.paused,
            model.new_drawing_name,
            model.pending_drawing_source,
            "A drawing with that name already exists.",
            model.pending_drawing_action,
            model.drawing_action_error,
            model.equation_tab_open,
            model.image_tab_open,
            model.equation_input,
            model.equation_x_range,
            model.equation_error,
            model.image_file_selected,
            model.image_style,
            model.image_colored,
            model.image_detail,
            model.image_preview_status,
            model.image_generating,
            model.image_error,
            model.output,
          ),
          $effect.none(),
        ];
      } else {
        let _block;
        let $2 = model.pending_drawing_source;
        if ($2 instanceof Some) {
          let source = $2[0];
          _block = source;
        } else {
          _block = model.source;
        }
        let new_source = _block;
        let deleted_starter_drawings = $list.filter(
          model.deleted_starter_drawings,
          (deleted_name) => { return deleted_name !== name; },
        );
        let _block$1;
        let _pipe = upsert_drawing(
          model.drawings,
          model.current_drawing,
          model.source,
        );
        _block$1 = $list.append(
          _pipe,
          listPrepend(new Drawing(name, new_source), $List$Empty$const),
        );
        let drawings = _block$1;
        persist_drawings(drawings);
        persist_deleted_starter_drawings(deleted_starter_drawings);
        $data.storage_set(current_drawing_storage_key, name);
        let next_model = new Model(
          model.source,
          model.code_open,
          drawings,
          deleted_starter_drawings,
          name,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          Option$None$const,
          Option$None$const,
          "",
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        );
        let $3 = update_drawing(next_model, new_source, true);
        let updated = $3[0];
        let drawing_effect = $3[1];
        return [
          updated,
          $effect.batch(
            listPrepend(
              $editor.mount(new_source, (var0) => { return new SetCode(var0); }),
              listPrepend(drawing_effect, $List$Empty$const),
            ),
          ),
        ];
      }
    }
  }
}

function select_drawing(model, name) {
  let drawings = upsert_drawing(
    model.drawings,
    model.current_drawing,
    model.source,
  );
  persist_drawings(drawings);
  let $ = find_drawing(drawings, name);
  if ($ instanceof Some) {
    let selected = $[0];
    $data.storage_set(current_drawing_storage_key, selected.name);
    let next_model = new Model(
      model.source,
      model.code_open,
      drawings,
      model.deleted_starter_drawings,
      selected.name,
      model.argument_sliders,
      model.selected_argument,
      model.speed,
      model.paused,
      model.new_drawing_name,
      model.pending_drawing_source,
      model.new_drawing_error,
      model.pending_drawing_action,
      model.drawing_action_error,
      model.equation_tab_open,
      model.image_tab_open,
      model.equation_input,
      model.equation_x_range,
      model.equation_error,
      model.image_file_selected,
      model.image_style,
      model.image_colored,
      model.image_detail,
      model.image_preview_status,
      model.image_generating,
      model.image_error,
      model.output,
    );
    let $1 = update_drawing(next_model, selected.source, true);
    let updated = $1[0];
    let drawing_effect = $1[1];
    return [
      updated,
      $effect.batch(
        listPrepend(
          $editor.mount(
            selected.source,
            (var0) => { return new SetCode(var0); },
          ),
          listPrepend(drawing_effect, $List$Empty$const),
        ),
      ),
    ];
  } else {
    return [
      new Model(
        model.source,
        model.code_open,
        drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        "That drawing was not found.",
      ),
      $effect.none(),
    ];
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let drawings = upsert_drawing(model.drawings, model.current_drawing, text);
    persist_drawings(drawings);
    return update_drawing(
      new Model(
        model.source,
        model.code_open,
        drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      text,
      false,
    );
  } else if (msg instanceof SetArgumentSlider) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let slider_value$1 = $[0];
      return update_drawing(
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          set_slider_value(
            model.argument_sliders,
            model.selected_argument,
            slider_value$1,
          ),
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        model.source,
        false,
      );
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          "Invalid argument slider value: " + value,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof SelectArgument) {
    let name = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        name,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetSpeedSlider) {
    let value = msg[0];
    let $ = parse_speed(value);
    if ($ instanceof Ok) {
      let speed = $[0];
      let rounded = round_to_hundredths(speed);
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          rounded,
          rounded === 0.0,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.from((_) => { return $render.set_speed(rounded); }),
      ];
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          "Invalid speed slider value: " + value,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof TogglePause) {
    let $ = model.paused;
    if ($) {
      let _block;
      let $1 = model.speed === 0.0;
      if ($1) {
        _block = 1.0;
      } else {
        _block = round_to_hundredths(model.speed);
      }
      let next_speed = _block;
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          next_speed,
          false,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.from((_) => { return $render.set_speed(next_speed); }),
      ];
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          true,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.from((_) => { return $render.set_speed(0.0); }),
      ];
    }
  } else if (msg instanceof RestartAnimation) {
    let _block;
    let $ = model.paused && (model.speed === 0.0);
    if ($) {
      _block = 1.0;
    } else {
      _block = round_to_hundredths(model.speed);
    }
    let next_speed = _block;
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        next_speed,
        false,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      $effect.from(
        (_) => {
          $render.set_speed(next_speed);
          return $render.reset_clock();
        },
      ),
    ];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    if (name === "") {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          new Some(""),
          Option$None$const,
          "",
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.none(),
      ];
    } else {
      let $ = name === delete_drawing_option;
      if ($) {
        return [
          new Model(
            model.source,
            model.code_open,
            model.drawings,
            model.deleted_starter_drawings,
            model.current_drawing,
            model.argument_sliders,
            model.selected_argument,
            model.speed,
            model.paused,
            model.new_drawing_name,
            model.pending_drawing_source,
            model.new_drawing_error,
            new Some(new DeleteDrawing(model.current_drawing)),
            "",
            model.equation_tab_open,
            model.image_tab_open,
            model.equation_input,
            model.equation_x_range,
            model.equation_error,
            model.image_file_selected,
            model.image_style,
            model.image_colored,
            model.image_detail,
            model.image_preview_status,
            model.image_generating,
            model.image_error,
            model.output,
          ),
          $effect.none(),
        ];
      } else {
        let $1 = name === reset_drawings_option;
        if ($1) {
          return [
            new Model(
              model.source,
              model.code_open,
              model.drawings,
              model.deleted_starter_drawings,
              model.current_drawing,
              model.argument_sliders,
              model.selected_argument,
              model.speed,
              model.paused,
              model.new_drawing_name,
              model.pending_drawing_source,
              model.new_drawing_error,
              new Some(DrawingAction$ResetDrawings$const),
              "",
              model.equation_tab_open,
              model.image_tab_open,
              model.equation_input,
              model.equation_x_range,
              model.equation_error,
              model.image_file_selected,
              model.image_style,
              model.image_colored,
              model.image_detail,
              model.image_preview_status,
              model.image_generating,
              model.image_error,
              model.output,
            ),
            $effect.none(),
          ];
        } else {
          return select_drawing(model, name);
        }
      }
    }
  } else if (msg instanceof SetNewDrawingName) {
    let name = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        new Some(name),
        model.pending_drawing_source,
        "",
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof CreateDrawing) {
    let $ = model.new_drawing_name;
    if ($ instanceof Some) {
      let name = $[0];
      return create_drawing(model, $string.trim(name));
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof CancelNewDrawing) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        Option$None$const,
        Option$None$const,
        "",
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ConfirmDrawingAction) {
    let $ = model.pending_drawing_action;
    if ($ instanceof Some) {
      let $1 = $[0];
      if ($1 instanceof DeleteDrawing) {
        let name = $1[0];
        return delete_drawing(model, name);
      } else {
        return reset_drawings(model);
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof CancelDrawingAction) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        Option$None$const,
        "",
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ShowDrawingTab) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        false,
        false,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        false,
        model.image_style,
        model.image_colored,
        model.image_detail,
        "",
        model.image_generating,
        model.image_error,
        model.output,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ShowEquationTab) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        true,
        false,
        model.equation_input,
        model.equation_x_range,
        "",
        false,
        model.image_style,
        model.image_colored,
        model.image_detail,
        "",
        model.image_generating,
        model.image_error,
        model.output,
      ),
      preview_equation_effect(model.equation_input, model.equation_x_range),
    ];
  } else if (msg instanceof ShowImageTab) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        false,
        true,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        "",
        model.output,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetEquation) {
    let text = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        text,
        model.equation_x_range,
        "",
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      preview_equation_effect(text, model.equation_x_range),
    ];
  } else if (msg instanceof ZoomEquation) {
    let next_range = msg[0];
    let clamped = $float.clamp(next_range, 2.0, 40.0);
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        clamped,
        "",
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      preview_equation_effect(model.equation_input, clamped),
    ];
  } else if (msg instanceof PickEquationExample) {
    let expr = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        expr,
        model.equation_x_range,
        "",
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      preview_equation_effect(expr, model.equation_x_range),
    ];
  } else if (msg instanceof EquationPreviewed) {
    let $ = msg[0];
    if ($ instanceof Ok) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          "",
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.none(),
      ];
    } else {
      let message = $[0];
      let $1 = $string.trim(model.equation_input) === "";
      if ($1) {
        return [
          new Model(
            model.source,
            model.code_open,
            model.drawings,
            model.deleted_starter_drawings,
            model.current_drawing,
            model.argument_sliders,
            model.selected_argument,
            model.speed,
            model.paused,
            model.new_drawing_name,
            model.pending_drawing_source,
            model.new_drawing_error,
            model.pending_drawing_action,
            model.drawing_action_error,
            model.equation_tab_open,
            model.image_tab_open,
            model.equation_input,
            model.equation_x_range,
            "",
            model.image_file_selected,
            model.image_style,
            model.image_colored,
            model.image_detail,
            model.image_preview_status,
            model.image_generating,
            model.image_error,
            model.output,
          ),
          $effect.none(),
        ];
      } else {
        return [
          new Model(
            model.source,
            model.code_open,
            model.drawings,
            model.deleted_starter_drawings,
            model.current_drawing,
            model.argument_sliders,
            model.selected_argument,
            model.speed,
            model.paused,
            model.new_drawing_name,
            model.pending_drawing_source,
            model.new_drawing_error,
            model.pending_drawing_action,
            model.drawing_action_error,
            model.equation_tab_open,
            model.image_tab_open,
            model.equation_input,
            model.equation_x_range,
            message,
            model.image_file_selected,
            model.image_style,
            model.image_colored,
            model.image_detail,
            model.image_preview_status,
            model.image_generating,
            model.image_error,
            model.output,
          ),
          $effect.none(),
        ];
      }
    }
  } else if (msg instanceof GenerateEquation) {
    let $ = $equation.generate(model.equation_input, model.equation_x_range);
    if ($ instanceof Ok) {
      let source = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          new Some(""),
          new Some(source),
          "",
          model.pending_drawing_action,
          model.drawing_action_error,
          false,
          false,
          model.equation_input,
          model.equation_x_range,
          "",
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.none(),
      ];
    } else {
      let message = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          message,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          model.image_error,
          model.output,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof SetImageFile) {
    let path = msg[0];
    let $ = path !== "";
    if ($) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          true,
          model.image_style,
          model.image_colored,
          model.image_detail,
          "Tracing preview...",
          model.image_generating,
          "",
          model.output,
        ),
        preview_image_effect(
          model.image_style,
          model.image_colored,
          model.image_detail,
        ),
      ];
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          false,
          model.image_style,
          model.image_colored,
          model.image_detail,
          "",
          model.image_generating,
          "",
          model.output,
        ),
        $effect.from(
          (_) => { return $image.clear_preview(image_preview_canvas_id); },
        ),
      ];
    }
  } else if (msg instanceof SetImageStyle) {
    let style = msg[0];
    let next_model = new Model(
      model.source,
      model.code_open,
      model.drawings,
      model.deleted_starter_drawings,
      model.current_drawing,
      model.argument_sliders,
      model.selected_argument,
      model.speed,
      model.paused,
      model.new_drawing_name,
      model.pending_drawing_source,
      model.new_drawing_error,
      model.pending_drawing_action,
      model.drawing_action_error,
      model.equation_tab_open,
      model.image_tab_open,
      model.equation_input,
      model.equation_x_range,
      model.equation_error,
      model.image_file_selected,
      style,
      model.image_colored,
      model.image_detail,
      (() => {
        let $ = model.image_file_selected;
        if ($) {
          return "Tracing preview...";
        } else {
          return "";
        }
      })(),
      model.image_generating,
      "",
      model.output,
    );
    let _block;
    let $ = model.image_file_selected;
    if ($) {
      _block = preview_image_effect(
        style,
        model.image_colored,
        model.image_detail,
      );
    } else {
      _block = $effect.none();
    }
    let fx = _block;
    return [next_model, fx];
  } else if (msg instanceof SetImageColored) {
    let colored = msg[0];
    let next_model = new Model(
      model.source,
      model.code_open,
      model.drawings,
      model.deleted_starter_drawings,
      model.current_drawing,
      model.argument_sliders,
      model.selected_argument,
      model.speed,
      model.paused,
      model.new_drawing_name,
      model.pending_drawing_source,
      model.new_drawing_error,
      model.pending_drawing_action,
      model.drawing_action_error,
      model.equation_tab_open,
      model.image_tab_open,
      model.equation_input,
      model.equation_x_range,
      model.equation_error,
      model.image_file_selected,
      model.image_style,
      colored,
      model.image_detail,
      (() => {
        let $ = model.image_file_selected;
        if ($) {
          return "Tracing preview...";
        } else {
          return "";
        }
      })(),
      model.image_generating,
      "",
      model.output,
    );
    let _block;
    let $ = model.image_file_selected;
    if ($) {
      _block = preview_image_effect(
        model.image_style,
        colored,
        model.image_detail,
      );
    } else {
      _block = $effect.none();
    }
    let fx = _block;
    return [next_model, fx];
  } else if (msg instanceof SetImageDetail) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let raw_detail = $[0];
      let detail = $int.clamp(raw_detail, 1, 5);
      let next_model = new Model(
        model.source,
        model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        detail,
        (() => {
          let $1 = model.image_file_selected;
          if ($1) {
            return "Tracing preview...";
          } else {
            return "";
          }
        })(),
        model.image_generating,
        "",
        model.output,
      );
      let _block;
      let $1 = model.image_file_selected;
      if ($1) {
        _block = preview_image_effect(
          model.image_style,
          model.image_colored,
          detail,
        );
      } else {
        _block = $effect.none();
      }
      let fx = _block;
      return [next_model, fx];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ImagePreviewed) {
    let $ = msg[0];
    if ($ instanceof Ok) {
      let status = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          status,
          model.image_generating,
          "",
          model.output,
        ),
        $effect.none(),
      ];
    } else {
      let message = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          "",
          model.image_generating,
          message,
          model.output,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof GenerateImage) {
    let $ = model.image_file_selected;
    if ($) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          true,
          "",
          model.output,
        ),
        $effect.from(
          (dispatch) => {
            return $image.generate(
              image_file_input_id,
              model.image_style,
              model.image_colored,
              model.image_detail,
              (result) => { return dispatch(new ImageGenerated(result)); },
            );
          },
        ),
      ];
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          model.image_generating,
          "Choose an image file first.",
          model.output,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof ImageGenerated) {
    let $ = msg[0];
    if ($ instanceof Ok) {
      let source = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          new Some(""),
          new Some(source),
          "",
          model.pending_drawing_action,
          model.drawing_action_error,
          false,
          false,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          false,
          model.image_style,
          model.image_colored,
          model.image_detail,
          "",
          false,
          "",
          model.output,
        ),
        $effect.none(),
      ];
    } else {
      let message = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.drawings,
          model.deleted_starter_drawings,
          model.current_drawing,
          model.argument_sliders,
          model.selected_argument,
          model.speed,
          model.paused,
          model.new_drawing_name,
          model.pending_drawing_source,
          model.new_drawing_error,
          model.pending_drawing_action,
          model.drawing_action_error,
          model.equation_tab_open,
          model.image_tab_open,
          model.equation_input,
          model.equation_x_range,
          model.equation_error,
          model.image_file_selected,
          model.image_style,
          model.image_colored,
          model.image_detail,
          model.image_preview_status,
          false,
          message,
          model.output,
        ),
        $effect.none(),
      ];
    }
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.drawings,
        model.deleted_starter_drawings,
        model.current_drawing,
        model.argument_sliders,
        model.selected_argument,
        model.speed,
        model.paused,
        model.new_drawing_name,
        model.pending_drawing_source,
        model.new_drawing_error,
        model.pending_drawing_action,
        model.drawing_action_error,
        model.equation_tab_open,
        model.image_tab_open,
        model.equation_input,
        model.equation_x_range,
        model.equation_error,
        model.image_file_selected,
        model.image_style,
        model.image_colored,
        model.image_detail,
        model.image_preview_status,
        model.image_generating,
        model.image_error,
        model.output,
      ),
      $effect.none(),
    ];
  }
}

function view_drawing_action_dialog(model) {
  let $ = model.pending_drawing_action;
  if ($ instanceof Some) {
    let action = $[0];
    let _block;
    if (action instanceof DeleteDrawing) {
      let name = action[0];
      _block = [
        "Delete drawing",
        ("Delete \"" + name) + "\"? The active drawing will switch to another saved drawing.",
        "Delete",
      ];
    } else {
      _block = [
        "Reset drawings to defaults",
        "This removes custom drawings and restores all built-in drawings to their original versions.",
        "Reset to defaults",
      ];
    }
    let $1 = _block;
    let title = $1[0];
    let description = $1[1];
    let button_label = $1[2];
    return $html.div(
      listPrepend($attr.class$("drawing-dialog-backdrop"), $List$Empty$const),
      listPrepend(
        $html.div(
          listPrepend(
            $attr.class$("drawing-dialog"),
            listPrepend(
              $attr.attribute("role", "dialog"),
              listPrepend(
                $attr.attribute("aria-modal", "true"),
                listPrepend(
                  $attr.attribute("aria-labelledby", "drawing-action-title"),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            $html.h2(
              listPrepend($attr.id("drawing-action-title"), $List$Empty$const),
              listPrepend($html.text(title), $List$Empty$const),
            ),
            listPrepend(
              $html.p(
                listPrepend(
                  $attr.class$("drawing-action-description"),
                  $List$Empty$const,
                ),
                listPrepend($html.text(description), $List$Empty$const),
              ),
              listPrepend(
                (() => {
                  let $2 = model.drawing_action_error;
                  if ($2 === "") {
                    return $element.none();
                  } else {
                    let message = $2;
                    return $html.p(
                      listPrepend(
                        $attr.class$("drawing-dialog-error"),
                        listPrepend(
                          $attr.attribute("role", "alert"),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend($html.text(message), $List$Empty$const),
                    );
                  }
                })(),
                listPrepend(
                  $html.div(
                    listPrepend(
                      $attr.class$("drawing-dialog-actions"),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.button(
                        listPrepend(
                          $attr.class$("icon-btn"),
                          listPrepend(
                            $attr.type_("button"),
                            listPrepend(
                              $event.on_click(Msg$CancelDrawingAction$const),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                        listPrepend($html.text("Cancel"), $List$Empty$const),
                      ),
                      listPrepend(
                        $html.button(
                          listPrepend(
                            $attr.class$("icon-btn drawing-dialog-delete"),
                            listPrepend(
                              $attr.type_("button"),
                              listPrepend(
                                $event.on_click(Msg$ConfirmDrawingAction$const),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                          listPrepend(
                            $html.text(button_label),
                            $List$Empty$const,
                          ),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else {
    return $element.none();
  }
}

function view_new_drawing_dialog(model) {
  let $ = model.new_drawing_name;
  if ($ instanceof Some) {
    let name = $[0];
    return $html.div(
      listPrepend($attr.class$("drawing-dialog-backdrop"), $List$Empty$const),
      listPrepend(
        $html.form(
          listPrepend(
            $attr.class$("drawing-dialog"),
            listPrepend(
              $attr.attribute("role", "dialog"),
              listPrepend(
                $attr.attribute("aria-modal", "true"),
                listPrepend(
                  $attr.attribute("aria-labelledby", "new-drawing-title"),
                  listPrepend(
                    $event.on_submit((_) => { return Msg$CreateDrawing$const; }),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
          listPrepend(
            $html.h2(
              listPrepend($attr.id("new-drawing-title"), $List$Empty$const),
              listPrepend($html.text("Create a new drawing"), $List$Empty$const),
            ),
            listPrepend(
              $html.label(
                listPrepend(
                  $attr.class$("drawing-name-field"),
                  $List$Empty$const,
                ),
                listPrepend(
                  $html.text("Name"),
                  listPrepend(
                    $html.input(
                      listPrepend(
                        $attr.type_("text"),
                        listPrepend(
                          $attr.attribute("name", "name"),
                          listPrepend(
                            $attr.attribute("autofocus", ""),
                            listPrepend(
                              $attr.attribute("required", ""),
                              listPrepend(
                                $attr.value(name),
                                listPrepend(
                                  $attr.attribute("aria-label", "Drawing name"),
                                  listPrepend(
                                    $event.on_input(
                                      (var0) => {
                                        return new SetNewDrawingName(var0);
                                      },
                                    ),
                                    $List$Empty$const,
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                (() => {
                  let $1 = model.new_drawing_error;
                  if ($1 === "") {
                    return $element.none();
                  } else {
                    let message = $1;
                    return $html.p(
                      listPrepend(
                        $attr.class$("drawing-dialog-error"),
                        listPrepend(
                          $attr.attribute("role", "alert"),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend($html.text(message), $List$Empty$const),
                    );
                  }
                })(),
                listPrepend(
                  $html.div(
                    listPrepend(
                      $attr.class$("drawing-dialog-actions"),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.button(
                        listPrepend(
                          $attr.class$("icon-btn"),
                          listPrepend(
                            $attr.type_("button"),
                            listPrepend(
                              $event.on_click(Msg$CancelNewDrawing$const),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                        listPrepend($html.text("Cancel"), $List$Empty$const),
                      ),
                      listPrepend(
                        $html.button(
                          listPrepend(
                            $attr.class$("icon-btn drawing-dialog-create"),
                            listPrepend(
                              $attr.type_("submit"),
                              $List$Empty$const,
                            ),
                          ),
                          listPrepend($html.text("Create"), $List$Empty$const),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else {
    return $element.none();
  }
}

function view_argument_slider(model) {
  let $ = model.argument_sliders;
  if ($ instanceof $Empty) {
    return $element.none();
  } else {
    let first_value = $.head[1];
    let selected_argument = selected_argument_for(
      model.argument_sliders,
      model.selected_argument,
    );
    let _block;
    let $1 = slider_value(model.argument_sliders, selected_argument);
    if ($1 instanceof Some) {
      let value = $1[0];
      _block = value;
    } else {
      _block = first_value;
    }
    let selected_value = _block;
    return $html.div(
      listPrepend($attr.class$("slider-control"), $List$Empty$const),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("slider-heading"), $List$Empty$const),
          listPrepend(
            $html.select(
              listPrepend(
                $attr.class$("drawing-select"),
                listPrepend(
                  $attr.attribute("aria-label", "Select draw argument"),
                  listPrepend(
                    $event.on_change(
                      (var0) => { return new SelectArgument(var0); },
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              $list.map(
                model.argument_sliders,
                (slider) => {
                  let name = slider[0];
                  return $html.option(
                    listPrepend(
                      $attr.value(name),
                      listPrepend(
                        $attr.selected(name === selected_argument),
                        $List$Empty$const,
                      ),
                    ),
                    name,
                  );
                },
              ),
            ),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("slider-value"), $List$Empty$const),
                listPrepend(
                  $html.text($int.to_string(selected_value)),
                  $List$Empty$const,
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.input(
            listPrepend(
              $attr.type_("range"),
              listPrepend(
                $attr.min("0"),
                listPrepend(
                  $attr.max("100"),
                  listPrepend(
                    $attr.step("1"),
                    listPrepend(
                      $attr.value($int.to_string(selected_value)),
                      listPrepend(
                        $attr.attribute("data-test-id", "shape-slider"),
                        listPrepend(
                          $attr.attribute(
                            "aria-label",
                            "Slider for " + selected_argument,
                          ),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetArgumentSlider(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    );
  }
}

function view_controls(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = "Paused";
  } else {
    _block = $float.to_string(round_to_hundredths(model.speed)) + "×";
  }
  let speed_label = _block;
  let _block$1;
  let $1 = model.paused;
  if ($1) {
    _block$1 = "▶";
  } else {
    _block$1 = "⏸";
  }
  let pause_icon = _block$1;
  let _block$2;
  let $2 = model.paused;
  if ($2) {
    _block$2 = "Resume animation";
  } else {
    _block$2 = "Pause animation";
  }
  let pause_title = _block$2;
  return $html.div(
    listPrepend($attr.class$("control-bar"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("playback-controls"), $List$Empty$const),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.type_("button"),
                listPrepend(
                  $attr.attribute("title", "Restart animation"),
                  listPrepend(
                    $attr.attribute("aria-label", "Restart animation"),
                    listPrepend(
                      $event.on_click(Msg$RestartAnimation$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
            listPrepend($html.text("↺"), $List$Empty$const),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.type_("button"),
                  listPrepend(
                    $attr.attribute("title", pause_title),
                    listPrepend(
                      $attr.attribute("aria-label", pause_title),
                      listPrepend(
                        $event.on_click(Msg$TogglePause$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
              ),
              listPrepend($html.text(pause_icon), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        view_argument_slider(model),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("slider-control"), $List$Empty$const),
            listPrepend(
              $html.div(
                listPrepend($attr.class$("slider-heading"), $List$Empty$const),
                listPrepend(
                  $html.span(
                    listPrepend($attr.class$("slider-label"), $List$Empty$const),
                    listPrepend($html.text("Speed"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.span(
                      listPrepend(
                        $attr.class$("slider-value"),
                        $List$Empty$const,
                      ),
                      listPrepend($html.text(speed_label), $List$Empty$const),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.min("-10"),
                      listPrepend(
                        $attr.max("10"),
                        listPrepend(
                          $attr.step("0.1"),
                          listPrepend(
                            $attr.value($float.to_string(model.speed)),
                            listPrepend(
                              $attr.attribute("data-test-id", "speed-slider"),
                              listPrepend(
                                $attr.attribute("aria-label", "Animation speed"),
                                listPrepend(
                                  $event.on_input(
                                    (var0) => {
                                      return new SetSpeedSlider(var0);
                                    },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_image_toggle_button(active, on_press, label) {
  let _block;
  if (active) {
    _block = "image-mode-btn active";
  } else {
    _block = "image-mode-btn";
  }
  let class_name = _block;
  return $html.button(
    listPrepend(
      $attr.class$(class_name),
      listPrepend(
        $attr.type_("button"),
        listPrepend($event.on_click(on_press), $List$Empty$const),
      ),
    ),
    listPrepend($html.text(label), $List$Empty$const),
  );
}

function view_image_panel(model) {
  let generate_attributes = listPrepend(
    $attr.class$("icon-btn equation-generate"),
    listPrepend(
      $attr.type_("button"),
      listPrepend($event.on_click(Msg$GenerateImage$const), $List$Empty$const),
    ),
  );
  let _block;
  let $ = model.image_file_selected && !model.image_generating;
  if ($) {
    _block = generate_attributes;
  } else {
    _block = $list.append(
      generate_attributes,
      listPrepend($attr.attribute("disabled", ""), $List$Empty$const),
    );
  }
  let generate_attributes$1 = _block;
  let _block$1;
  let $1 = model.image_file_selected;
  if ($1) {
    _block$1 = "image-preview-wrap";
  } else {
    _block$1 = "image-preview-wrap hidden";
  }
  let preview_wrap_class = _block$1;
  return $html.div(
    listPrepend($attr.class$("equation-panel image-panel"), $List$Empty$const),
    listPrepend(
      $html.p(
        listPrepend($attr.class$("equation-help"), $List$Empty$const),
        listPrepend(
          $html.text(
            "Upload a PNG, JPEG, WebP, or GIF (up to 10 MB). Choose Flow Sketch, Horizontal, or Vertical lines in Monochrome or Color.",
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("image-upload-label"), $List$Empty$const),
          listPrepend(
            $html.text("Choose an image"),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.id(image_file_input_id),
                  listPrepend(
                    $attr.type_("file"),
                    listPrepend(
                      $attr.class$("image-file-input"),
                      listPrepend(
                        $attr.attribute(
                          "accept",
                          "image/png,image/jpeg,image/webp,image/gif",
                        ),
                        listPrepend(
                          $attr.attribute("aria-label", "Choose an image"),
                          listPrepend(
                            $event.on_change(
                              (var0) => { return new SetImageFile(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("image-options"), $List$Empty$const),
            listPrepend(
              $html.div(
                listPrepend(
                  $attr.class$("image-option-group"),
                  $List$Empty$const,
                ),
                listPrepend(
                  $html.span(
                    listPrepend(
                      $attr.class$("image-option-label"),
                      $List$Empty$const,
                    ),
                    listPrepend($html.text("Style"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.div(
                      listPrepend(
                        $attr.class$("image-mode-buttons"),
                        $List$Empty$const,
                      ),
                      listPrepend(
                        view_image_toggle_button(
                          model.image_style === "flow",
                          new SetImageStyle("flow"),
                          "Flow Sketch",
                        ),
                        listPrepend(
                          view_image_toggle_button(
                            model.image_style === "horizontal",
                            new SetImageStyle("horizontal"),
                            "Horizontal",
                          ),
                          listPrepend(
                            view_image_toggle_button(
                              model.image_style === "vertical",
                              new SetImageStyle("vertical"),
                              "Vertical",
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.div(
                  listPrepend(
                    $attr.class$("image-option-group"),
                    $List$Empty$const,
                  ),
                  listPrepend(
                    $html.span(
                      listPrepend(
                        $attr.class$("image-option-label"),
                        $List$Empty$const,
                      ),
                      listPrepend($html.text("Color"), $List$Empty$const),
                    ),
                    listPrepend(
                      $html.div(
                        listPrepend(
                          $attr.class$("image-mode-buttons"),
                          $List$Empty$const,
                        ),
                        listPrepend(
                          view_image_toggle_button(
                            !model.image_colored,
                            new SetImageColored(false),
                            "Monochrome",
                          ),
                          listPrepend(
                            view_image_toggle_button(
                              model.image_colored,
                              new SetImageColored(true),
                              "Color",
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend(
                  $html.label(
                    listPrepend(
                      $attr.class$("image-option-group image-detail-control"),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.div(
                        listPrepend(
                          $attr.class$("slider-heading"),
                          $List$Empty$const,
                        ),
                        listPrepend(
                          $html.span(
                            listPrepend(
                              $attr.class$("image-option-label"),
                              $List$Empty$const,
                            ),
                            listPrepend($html.text("Detail"), $List$Empty$const),
                          ),
                          listPrepend(
                            $html.span(
                              listPrepend(
                                $attr.class$("slider-value"),
                                $List$Empty$const,
                              ),
                              listPrepend(
                                $html.text(
                                  $int.to_string(model.image_detail) + " / 5",
                                ),
                                $List$Empty$const,
                              ),
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      listPrepend(
                        $html.input(
                          listPrepend(
                            $attr.type_("range"),
                            listPrepend(
                              $attr.min("1"),
                              listPrepend(
                                $attr.max("5"),
                                listPrepend(
                                  $attr.step("1"),
                                  listPrepend(
                                    $attr.value(
                                      $int.to_string(model.image_detail),
                                    ),
                                    listPrepend(
                                      $attr.attribute(
                                        "aria-label",
                                        "Image tracing detail",
                                      ),
                                      listPrepend(
                                        $event.on_input(
                                          (var0) => {
                                            return new SetImageDetail(var0);
                                          },
                                        ),
                                        $List$Empty$const,
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            $html.div(
              listPrepend($attr.class$(preview_wrap_class), $List$Empty$const),
              listPrepend(
                $html.canvas(
                  listPrepend(
                    $attr.id(image_preview_canvas_id),
                    listPrepend(
                      $attr.class$("image-preview-canvas"),
                      listPrepend(
                        $attr.width(220),
                        listPrepend(
                          $attr.height(220),
                          listPrepend(
                            $attr.attribute(
                              "aria-label",
                              "Engraved image preview",
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  (() => {
                    let $2 = model.image_preview_status;
                    if ($2 === "") {
                      return $element.none();
                    } else {
                      let status = $2;
                      return $html.span(
                        listPrepend(
                          $attr.class$("image-preview-status"),
                          $List$Empty$const,
                        ),
                        listPrepend($html.text(status), $List$Empty$const),
                      );
                    }
                  })(),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              (() => {
                let $2 = model.image_generating;
                if ($2) {
                  return $html.p(
                    listPrepend(
                      $attr.class$("equation-help"),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.text("Tracing image..."),
                      $List$Empty$const,
                    ),
                  );
                } else {
                  return $element.none();
                }
              })(),
              listPrepend(
                (() => {
                  let $2 = model.image_error;
                  if ($2 === "") {
                    return $element.none();
                  } else {
                    let message = $2;
                    return $html.p(
                      listPrepend(
                        $attr.class$("equation-error"),
                        listPrepend(
                          $attr.attribute("role", "alert"),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend($html.text(message), $List$Empty$const),
                    );
                  }
                })(),
                listPrepend(
                  $html.button(
                    generate_attributes$1,
                    listPrepend(
                      $html.text(
                        (() => {
                          let $2 = model.image_generating;
                          if ($2) {
                            return "Tracing...";
                          } else {
                            return "Trace and create drawing...";
                          }
                        })(),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_equation_chip(expr) {
  return $html.button(
    listPrepend(
      $attr.class$("equation-chip"),
      listPrepend(
        $attr.type_("button"),
        listPrepend(
          $event.on_click(new PickEquationExample(expr)),
          $List$Empty$const,
        ),
      ),
    ),
    listPrepend($html.text(expr), $List$Empty$const),
  );
}

function view_equation_panel(model) {
  let range_label = ((("x: [-" + $int.to_string(
    $float.round(model.equation_x_range),
  )) + ", ") + $int.to_string($float.round(model.equation_x_range))) + "]";
  return $html.form(
    listPrepend(
      $attr.class$("equation-panel"),
      listPrepend(
        $event.on_submit((_) => { return Msg$GenerateEquation$const; }),
        $List$Empty$const,
      ),
    ),
    listPrepend(
      $html.p(
        listPrepend($attr.class$("equation-help"), $List$Empty$const),
        listPrepend(
          $html.text(
            "Plot one or more equations (separated by ';'), e.g. y = sin(x); y = 0.2x^2 - 2. Supports sin, cos, tan, sqrt, abs, ln, log, exp, pi, e.",
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("text"),
            listPrepend(
              $attr.class$("equation-input"),
              listPrepend(
                $attr.value(model.equation_input),
                listPrepend(
                  $attr.attribute("placeholder", "y = sin(x)"),
                  listPrepend(
                    $attr.attribute("aria-label", "Equation in x"),
                    listPrepend(
                      $event.on_input(
                        (var0) => { return new SetEquation(var0); },
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("equation-presets"), $List$Empty$const),
            listPrepend(
              view_equation_chip("y = sin(x)"),
              listPrepend(
                view_equation_chip("y = 0.2x^2 - 3"),
                listPrepend(
                  view_equation_chip("y = tan(x)"),
                  listPrepend(
                    view_equation_chip("y = sin(x); y = cos(x)"),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
          listPrepend(
            $html.div(
              listPrepend(
                $attr.class$("equation-preview-box"),
                $List$Empty$const,
              ),
              listPrepend(
                $html.canvas(
                  listPrepend(
                    $attr.id(equation_preview_canvas_id),
                    listPrepend(
                      $attr.class$("equation-preview-canvas"),
                      listPrepend(
                        $attr.width(280),
                        listPrepend(
                          $attr.height(280),
                          listPrepend(
                            $attr.attribute(
                              "aria-label",
                              "Live equation graph preview",
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.div(
                    listPrepend(
                      $attr.class$("equation-zoom-bar"),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.span(
                        listPrepend(
                          $attr.class$("equation-range-label"),
                          $List$Empty$const,
                        ),
                        listPrepend($html.text(range_label), $List$Empty$const),
                      ),
                      listPrepend(
                        $html.div(
                          listPrepend(
                            $attr.class$("equation-zoom-buttons"),
                            $List$Empty$const,
                          ),
                          listPrepend(
                            $html.button(
                              listPrepend(
                                $attr.class$("image-mode-btn"),
                                listPrepend(
                                  $attr.type_("button"),
                                  listPrepend(
                                    $attr.attribute("title", "Zoom in"),
                                    listPrepend(
                                      $event.on_click(
                                        new ZoomEquation(
                                          model.equation_x_range / 1.5,
                                        ),
                                      ),
                                      $List$Empty$const,
                                    ),
                                  ),
                                ),
                              ),
                              listPrepend($html.text("+"), $List$Empty$const),
                            ),
                            listPrepend(
                              $html.button(
                                listPrepend(
                                  $attr.class$("image-mode-btn"),
                                  listPrepend(
                                    $attr.type_("button"),
                                    listPrepend(
                                      $attr.attribute("title", "Reset view"),
                                      listPrepend(
                                        $event.on_click(new ZoomEquation(10.0)),
                                        $List$Empty$const,
                                      ),
                                    ),
                                  ),
                                ),
                                listPrepend(
                                  $html.text("Reset"),
                                  $List$Empty$const,
                                ),
                              ),
                              listPrepend(
                                $html.button(
                                  listPrepend(
                                    $attr.class$("image-mode-btn"),
                                    listPrepend(
                                      $attr.type_("button"),
                                      listPrepend(
                                        $attr.attribute("title", "Zoom out"),
                                        listPrepend(
                                          $event.on_click(
                                            new ZoomEquation(
                                              model.equation_x_range * 1.5,
                                            ),
                                          ),
                                          $List$Empty$const,
                                        ),
                                      ),
                                    ),
                                  ),
                                  listPrepend(
                                    $html.text("−"),
                                    $List$Empty$const,
                                  ),
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              (() => {
                let $ = model.equation_error;
                if ($ === "") {
                  return $element.none();
                } else {
                  let message = $;
                  return $html.p(
                    listPrepend(
                      $attr.class$("equation-error"),
                      listPrepend(
                        $attr.attribute("role", "alert"),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text(message), $List$Empty$const),
                  );
                }
              })(),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn equation-generate"),
                    listPrepend($attr.type_("submit"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.text("Generate drawing..."),
                    $List$Empty$const,
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_equation_tools(model) {
  let _block;
  let $ = model.equation_tab_open || model.image_tab_open;
  if ($) {
    _block = "equation-tab";
  } else {
    _block = "equation-tab active";
  }
  let drawing_tab_class = _block;
  let _block$1;
  let $1 = model.equation_tab_open;
  if ($1) {
    _block$1 = "equation-tab active";
  } else {
    _block$1 = "equation-tab";
  }
  let equation_tab_class = _block$1;
  let _block$2;
  let $2 = model.image_tab_open;
  if ($2) {
    _block$2 = "equation-tab active";
  } else {
    _block$2 = "equation-tab";
  }
  let image_tab_class = _block$2;
  return $html.div(
    listPrepend($attr.class$("equation-tools"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("equation-tabs"), $List$Empty$const),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$(drawing_tab_class),
              listPrepend(
                $attr.type_("button"),
                listPrepend(
                  $event.on_click(Msg$ShowDrawingTab$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend($html.text("Drawing"), $List$Empty$const),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$(equation_tab_class),
                listPrepend(
                  $attr.type_("button"),
                  listPrepend(
                    $event.on_click(Msg$ShowEquationTab$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend($html.text("Equation"), $List$Empty$const),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$(image_tab_class),
                  listPrepend(
                    $attr.type_("button"),
                    listPrepend(
                      $event.on_click(Msg$ShowImageTab$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("Image"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
      listPrepend(
        (() => {
          let $3 = model.equation_tab_open;
          let $4 = model.image_tab_open;
          if ($3) {
            if (!$4) {
              return view_equation_panel(model);
            } else {
              return $element.none();
            }
          } else if ($4) {
            return view_image_panel(model);
          } else {
            return $element.none();
          }
        })(),
        $List$Empty$const,
      ),
    ),
  );
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_equation_tools(model),
      listPrepend(
        view_reveal_code(model),
        listPrepend(
          $html.canvas(
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend(
                $attr.class$("canvas"),
                listPrepend(
                  $attr.attribute("aria-label", "Animated drawing preview"),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            view_controls(model),
            listPrepend(
              (() => {
                let $ = model.output;
                if ($ === "") {
                  return $element.none();
                } else {
                  let message = $;
                  return $html.pre(
                    listPrepend($attr.class$("output"), $List$Empty$const),
                    listPrepend($html.text(message), $List$Empty$const),
                  );
                }
              })(),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_drawing_controls(model) {
  return $html.div(
    listPrepend($attr.class$("drawing-controls"), $List$Empty$const),
    listPrepend(
      $html.select(
        listPrepend(
          $attr.class$("drawing-select"),
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $attr.attribute("aria-label", "Select drawing"),
              listPrepend(
                $attr.value(model.current_drawing),
                listPrepend(
                  $attr.property("value", $json.string(model.current_drawing)),
                  listPrepend(
                    $event.on_change(
                      (var0) => { return new SelectDrawing(var0); },
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ),
        (() => {
          let _pipe = $list.map(
            model.drawings,
            (drawing) => {
              return $html.option(
                listPrepend(
                  $attr.value(drawing.name),
                  listPrepend(
                    $attr.selected(drawing.name === model.current_drawing),
                    $List$Empty$const,
                  ),
                ),
                drawing.name,
              );
            },
          );
          return $list.append(
            _pipe,
            listPrepend(
              $html.option(
                listPrepend(
                  $attr.value(""),
                  listPrepend(
                    $attr.selected(model.current_drawing === ""),
                    $List$Empty$const,
                  ),
                ),
                "New drawing...",
              ),
              listPrepend(
                $html.option(
                  listPrepend(
                    $attr.value(delete_drawing_option),
                    listPrepend($attr.selected(false), $List$Empty$const),
                  ),
                  "Delete current drawing...",
                ),
                listPrepend(
                  $html.option(
                    listPrepend(
                      $attr.value(reset_drawings_option),
                      listPrepend($attr.selected(false), $List$Empty$const),
                    ),
                    "Reset to defaults...",
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          );
        })(),
      ),
      $List$Empty$const,
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $editor.view_panel(Msg$ToggleCode$const, view_drawing_controls(model)),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        view_anim(model),
        listPrepend(
          view_new_drawing_dialog(model),
          listPrepend(view_drawing_action_dialog(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      1820,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 53641,
        end: 53690,
        pattern_start: 53652,
        pattern_end: 53657
      }
    )
  }
  return undefined;
}
