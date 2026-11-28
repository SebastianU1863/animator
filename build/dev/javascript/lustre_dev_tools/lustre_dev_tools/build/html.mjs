//# sourceMappingURL=html.mjs.map
import * as $filepath from "../../../filepath/filepath.mjs";
import * as $dict from "../../../gleam_stdlib/gleam/dict.mjs";
import * as $list from "../../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../../gleam_stdlib/gleam/option.mjs";
import * as $result from "../../../gleam_stdlib/gleam/result.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import * as $attribute from "../../../lustre/lustre/attribute.mjs";
import { attribute } from "../../../lustre/lustre/attribute.mjs";
import * as $element from "../../../lustre/lustre/element.mjs";
import * as $html from "../../../lustre/lustre/element/html.mjs";
import * as $tom from "../../../tom/tom.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
} from "../../gleam.mjs";
import * as $project from "../../lustre_dev_tools/project.mjs";

function body(project) {
  return $element.unsafe_raw_html(
    "",
    "body",
    $List$Empty$const,
    (() => {
      let _pipe = $tom.get_string(
        project.options,
        listPrepend("html", listPrepend("body", $List$Empty$const)),
      );
      return $result.unwrap(_pipe, "<div id=\"app\"></div>");
    })(),
  );
}

function scripts(project) {
  return $element.fragment(
    (() => {
      let _pipe = $tom.get_array(
        project.options,
        listPrepend("html", listPrepend("scripts", $List$Empty$const)),
      );
      let _pipe$1 = $result.map(
        _pipe,
        (_capture) => { return $list.filter_map(_capture, $tom.as_table); },
      );
      let _pipe$2 = $result.map(
        _pipe$1,
        (_capture) => {
          return $list.filter_map(
            _capture,
            (toml) => {
              let src = $tom.get_string(
                toml,
                listPrepend("src", $List$Empty$const),
              );
              let content = $tom.get_string(
                toml,
                listPrepend("content", $List$Empty$const),
              );
              let type_ = $tom.get_string(
                toml,
                listPrepend("type", $List$Empty$const),
              );
              if (src instanceof Ok) {
                if (type_ instanceof Ok) {
                  let src$1 = src[0];
                  let type_value = type_[0];
                  return new Ok(
                    $html.script(
                      listPrepend(
                        $attribute.src(src$1),
                        listPrepend(
                          $attribute.type_(type_value),
                          $List$Empty$const,
                        ),
                      ),
                      "",
                    ),
                  );
                } else {
                  let src$1 = src[0];
                  return new Ok(
                    $html.script(
                      listPrepend($attribute.src(src$1), $List$Empty$const),
                      "",
                    ),
                  );
                }
              } else if (content instanceof Ok) {
                if (type_ instanceof Ok) {
                  let content$1 = content[0];
                  let type_value = type_[0];
                  return new Ok(
                    $html.script(
                      listPrepend(
                        $attribute.type_(type_value),
                        $List$Empty$const,
                      ),
                      content$1,
                    ),
                  );
                } else {
                  let content$1 = content[0];
                  return new Ok($html.script($List$Empty$const, content$1));
                }
              } else {
                return new Error(undefined);
              }
            },
          );
        },
      );
      return $result.unwrap(_pipe$2, $List$Empty$const);
    })(),
  );
}

function stylesheets(project) {
  return $element.fragment(
    (() => {
      let _pipe = $tom.get_array(
        project.options,
        listPrepend("html", listPrepend("stylesheets", $List$Empty$const)),
      );
      let _pipe$1 = $result.map(
        _pipe,
        (_capture) => { return $list.filter_map(_capture, $tom.as_table); },
      );
      let _pipe$2 = $result.map(
        _pipe$1,
        (_capture) => {
          return $list.filter_map(
            _capture,
            (toml) => {
              let href = $tom.get_string(
                toml,
                listPrepend("href", $List$Empty$const),
              );
              let content = $tom.get_string(
                toml,
                listPrepend("content", $List$Empty$const),
              );
              if (href instanceof Ok) {
                let href$1 = href[0];
                return new Ok(
                  $html.link(
                    listPrepend(
                      $attribute.href(href$1),
                      listPrepend(
                        $attribute.rel("stylesheet"),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                );
              } else if (content instanceof Ok) {
                let content$1 = content[0];
                return new Ok($html.style($List$Empty$const, content$1));
              } else {
                return new Error(undefined);
              }
            },
          );
        },
      );
      return $result.unwrap(_pipe$2, $List$Empty$const);
    })(),
  );
}

function as_attribute(key, toml) {
  let $ = $tom.as_string(toml);
  let $1 = $tom.as_bool(toml);
  if ($ instanceof Ok) {
    let value = $[0];
    return new Ok(attribute(key, value));
  } else if ($1 instanceof Ok) {
    if ($1[0]) {
      return new Ok(attribute(key, ""));
    } else {
      return new Error(undefined);
    }
  } else {
    return new Error(undefined);
  }
}

function links(project) {
  return $element.fragment(
    (() => {
      let _pipe = $tom.get_array(
        project.options,
        listPrepend("html", listPrepend("links", $List$Empty$const)),
      );
      let _pipe$1 = $result.map(
        _pipe,
        (_capture) => { return $list.filter_map(_capture, $tom.as_table); },
      );
      let _pipe$2 = $result.map(
        _pipe$1,
        (_capture) => {
          return $list.map(
            _capture,
            ((_capture) => {
              return $dict.fold(
                _capture,
                $List$Empty$const,
                (attributes, key, toml) => {
                  let $ = as_attribute(key, toml);
                  if ($ instanceof Ok) {
                    let attribute$1 = $[0];
                    return listPrepend(attribute$1, attributes);
                  } else {
                    return attributes;
                  }
                },
              );
            }),
          );
        },
      );
      let _pipe$3 = $result.map(
        _pipe$2,
        (_capture) => {
          return $list.filter_map(
            _capture,
            (attributes) => {
              if (attributes instanceof $Empty) {
                return new Error(undefined);
              } else {
                return new Ok($html.link(attributes));
              }
            },
          );
        },
      );
      return $result.unwrap(_pipe$3, $List$Empty$const);
    })(),
  );
}

function title(project, entry) {
  let name = $filepath.base_name(entry);
  return $html.title(
    $List$Empty$const,
    (() => {
      let _pipe = $tom.get_string(
        project.options,
        listPrepend("html", listPrepend("title", $List$Empty$const)),
      );
      return $result.unwrap(_pipe, name);
    })(),
  );
}

function meta(project) {
  return $element.fragment(
    (() => {
      let _pipe = $tom.get_array(
        project.options,
        listPrepend("html", listPrepend("meta", $List$Empty$const)),
      );
      let _pipe$1 = $result.map(
        _pipe,
        (_capture) => { return $list.filter_map(_capture, $tom.as_table); },
      );
      let _pipe$2 = $result.map(
        _pipe$1,
        (_capture) => {
          return $list.map(
            _capture,
            ((_capture) => {
              return $dict.fold(
                _capture,
                $List$Empty$const,
                (attributes, key, toml) => {
                  let $ = as_attribute(key, toml);
                  if ($ instanceof Ok) {
                    let attribute$1 = $[0];
                    return listPrepend(attribute$1, attributes);
                  } else {
                    return attributes;
                  }
                },
              );
            }),
          );
        },
      );
      let _pipe$3 = $result.map(
        _pipe$2,
        (_capture) => {
          return $list.filter_map(
            _capture,
            (attributes) => {
              if (attributes instanceof $Empty) {
                return new Error(undefined);
              } else {
                return new Ok($html.meta(attributes));
              }
            },
          );
        },
      );
      return $result.unwrap(_pipe$3, $List$Empty$const);
    })(),
  );
}

function lang(project) {
  return $attribute.lang(
    (() => {
      let _pipe = $tom.get_string(
        project.options,
        listPrepend("html", listPrepend("lang", $List$Empty$const)),
      );
      return $result.unwrap(_pipe, "en");
    })(),
  );
}

/**
 *
 */
export function generate(project, entry, tailwind_entry, minify) {
  let name = $filepath.base_name(entry);
  let html = $html.html(
    listPrepend(lang(project), $List$Empty$const),
    listPrepend(
      $html.head(
        $List$Empty$const,
        listPrepend(
          $html.meta(
            listPrepend($attribute.charset("utf-8"), $List$Empty$const),
          ),
          listPrepend(
            $html.meta(
              listPrepend(
                $attribute.name("viewport"),
                listPrepend(
                  $attribute.content("width=device-width, initial-scale=1"),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              meta(project),
              listPrepend(
                title(project, entry),
                listPrepend(
                  links(project),
                  listPrepend(
                    stylesheets(project),
                    listPrepend(
                      (() => {
                        if (tailwind_entry instanceof Some) {
                          let entry$1 = tailwind_entry[0];
                          return $html.link(
                            listPrepend(
                              $attribute.rel("stylesheet"),
                              listPrepend(
                                $attribute.href(
                                  "/" + $filepath.base_name(entry$1),
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          );
                        } else {
                          return $element.none();
                        }
                      })(),
                      listPrepend(
                        scripts(project),
                        listPrepend(
                          $html.script(
                            listPrepend(
                              $attribute.type_("module"),
                              listPrepend(
                                $attribute.src(("/" + name) + ".js"),
                                $List$Empty$const,
                              ),
                            ),
                            "",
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
      ),
      listPrepend(body(project), $List$Empty$const),
    ),
  );
  if (minify) {
    return $element.to_document_string(html);
  } else {
    return "<!doctype html>\n" + $element.to_readable_string(html);
  }
}

/**
 *
 */
export function dev(project, entry, tailwind_entry) {
  let html = $html.html(
    listPrepend(lang(project), $List$Empty$const),
    listPrepend(
      $html.head(
        $List$Empty$const,
        listPrepend(
          $html.meta(
            listPrepend($attribute.charset("utf-8"), $List$Empty$const),
          ),
          listPrepend(
            $html.meta(
              listPrepend(
                $attribute.name("viewport"),
                listPrepend(
                  $attribute.content("width=device-width, initial-scale=1"),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              meta(project),
              listPrepend(
                title(project, entry),
                listPrepend(
                  links(project),
                  listPrepend(
                    stylesheets(project),
                    listPrepend(
                      (() => {
                        if (tailwind_entry instanceof Some) {
                          let entry$1 = tailwind_entry[0];
                          return $html.link(
                            listPrepend(
                              $attribute.rel("stylesheet"),
                              listPrepend(
                                $attribute.href(
                                  "/" + $filepath.base_name(entry$1),
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          );
                        } else {
                          return $element.none();
                        }
                      })(),
                      listPrepend(
                        scripts(project),
                        listPrepend(
                          $html.script(
                            listPrepend(
                              $attribute.src("/.lustre/server-hot-reload.js"),
                              $List$Empty$const,
                            ),
                            "",
                          ),
                          listPrepend(
                            (() => {
                              let $ = project.has_node_modules;
                              if ($) {
                                return $html.script(
                                  listPrepend(
                                    $attribute.type_("module"),
                                    listPrepend(
                                      $attribute.src(("/" + entry) + ".dev.js"),
                                      $List$Empty$const,
                                    ),
                                  ),
                                  "",
                                );
                              } else {
                                return $html.script(
                                  listPrepend(
                                    $attribute.type_("module"),
                                    $List$Empty$const,
                                  ),
                                  (() => {
                                    let _pipe = "\n              import { main } from '/${name}/${entry}.mjs';\n\n              main();\n              ";
                                    let _pipe$1 = $string.replace(
                                      _pipe,
                                      "${name}",
                                      project.name,
                                    );
                                    return $string.replace(
                                      _pipe$1,
                                      "${entry}",
                                      entry,
                                    );
                                  })(),
                                );
                              }
                            })(),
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
        ),
      ),
      listPrepend(body(project), $List$Empty$const),
    ),
  );
  return $element.to_document_string(html);
}
