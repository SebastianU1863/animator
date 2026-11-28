//# sourceMappingURL=proxy.mjs.map
import * as $collie from "../../../collie/collie.mjs";
import * as $filepath from "../../../filepath/filepath.mjs";
import * as $process from "../../../gleam_erlang/gleam/erlang/process.mjs";
import * as $http from "../../../gleam_http/gleam/http.mjs";
import * as $request from "../../../gleam_http/gleam/http/request.mjs";
import { Request } from "../../../gleam_http/gleam/http/request.mjs";
import * as $response from "../../../gleam_http/gleam/http/response.mjs";
import * as $httpc from "../../../gleam_httpc/gleam/httpc.mjs";
import * as $actor from "../../../gleam_otp/gleam/otp/actor.mjs";
import { Started } from "../../../gleam_otp/gleam/otp/actor.mjs";
import * as $bool from "../../../gleam_stdlib/gleam/bool.mjs";
import * as $bytes_tree from "../../../gleam_stdlib/gleam/bytes_tree.mjs";
import * as $dict from "../../../gleam_stdlib/gleam/dict.mjs";
import * as $list from "../../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../../gleam_stdlib/gleam/option.mjs";
import * as $result from "../../../gleam_stdlib/gleam/result.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import * as $uri from "../../../gleam_stdlib/gleam/uri.mjs";
import { Uri } from "../../../gleam_stdlib/gleam/uri.mjs";
import * as $mist from "../../../mist/mist.mjs";
import * as $tom from "../../../tom/tom.mjs";
import * as $wisp from "../../../wisp/wisp.mjs";
import {
  Ok,
  Error,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "../../gleam.mjs";
import * as $error from "../../lustre_dev_tools/error.mjs";

export class Proxy extends $CustomType {
  constructor(from, to) {
    super();
    this.from = from;
    this.to = to;
  }
}
export const Proxy$Proxy = (from, to) => new Proxy(from, to);
export const Proxy$isProxy = (value) => value instanceof Proxy;
export const Proxy$Proxy$from = (value) => value.from;
export const Proxy$Proxy$0 = (value) => value.from;
export const Proxy$Proxy$to = (value) => value.to;
export const Proxy$Proxy$1 = (value) => value.to;

class ClientSentText extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class ClientSentBits extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class ClientClosed extends $CustomType {}
const FromClient$ClientClosed$const = new ClientClosed();

class ProxySentText extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class ProxySentBits extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class ProxyClosed extends $CustomType {}
const FromProxy$ProxyClosed$const = new ProxyClosed();

class ClientSentSubject extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class Buffering extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class Connected extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

export function new$(from, to) {
  let $ = $uri.parse(to);
  if ($ instanceof Ok) {
    if (from === "") {
      return new Error($error.Error$ProxyMissingFrom$const);
    } else if (from.charCodeAt(0) === 47) {
      if ($[0].host instanceof Some) {
        let to$1 = $[0];
        return new Ok(new Proxy(from, to$1));
      } else {
        return new Error($error.Error$ProxyMissingTo$const);
      }
    } else if ($[0].host instanceof Some) {
      let to$1 = $[0];
      return new Ok(new Proxy("/" + from, to$1));
    } else {
      return new Error($error.Error$ProxyMissingTo$const);
    }
  } else if (from === "") {
    return new Error($error.Error$ProxyMissingFromTo$const);
  } else {
    return new Error($error.Error$ProxyMissingTo$const);
  }
}

function parse_proxy(options) {
  return $result.try$(
    (() => {
      let _pipe = $tom.get_string(
        options,
        listPrepend("from", $List$Empty$const),
      );
      return $result.replace_error(_pipe, $error.Error$ProxyMissingFrom$const);
    })(),
    (from) => {
      return $result.try$(
        (() => {
          let _pipe = $tom.get_string(
            options,
            listPrepend("to", $List$Empty$const),
          );
          return $result.replace_error(_pipe, $error.Error$ProxyMissingTo$const);
        })(),
        (to) => { return new$(from, to); },
      );
    },
  );
}

export function get_proxies_from_config(config, path) {
  let $ = $tom.get(config, path);
  if ($ instanceof Ok) {
    let proxy_toml = $[0];
    if (proxy_toml instanceof $tom.Array) {
      let array = proxy_toml[0];
      let _pipe = array;
      let _pipe$1 = $list.map(
        _pipe,
        (table) => {
          if (table instanceof $tom.Table) {
            let proxy = table[0];
            return parse_proxy(proxy);
          } else if (table instanceof $tom.InlineTable) {
            let proxy = table[0];
            return parse_proxy(proxy);
          } else {
            return new Error($error.Error$ProxyInvalidConfig$const);
          }
        },
      );
      return $result.all(_pipe$1);
    } else if (proxy_toml instanceof $tom.Table) {
      let table = proxy_toml[0];
      let _pipe = table;
      let _pipe$1 = parse_proxy(_pipe);
      return $result.map(_pipe$1, $list.wrap);
    } else if (proxy_toml instanceof $tom.InlineTable) {
      let table = proxy_toml[0];
      let _pipe = table;
      let _pipe$1 = parse_proxy(_pipe);
      return $result.map(_pipe$1, $list.wrap);
    } else {
      return new Error($error.Error$ProxyInvalidConfig$const);
    }
  } else {
    let e = $[0];
    if (e instanceof $tom.NotFound) {
      return new Ok($List$Empty$const);
    } else {
      return new Error($error.Error$ProxyInvalidConfig$const);
    }
  }
}

function match_proxy(request, proxies) {
  return $list.find_map(
    proxies,
    (proxy) => {
      let $ = $string.split_once(request.path, proxy.from);
      if ($ instanceof Ok && $[0][0] === "") {
        let path = $[0][1];
        return new Ok(
          (() => {
            let _record = proxy.to;
            return new Uri(
              _record.scheme,
              _record.userinfo,
              _record.host,
              _record.port,
              $filepath.join(proxy.to.path, path),
              _record.query,
              _record.fragment,
            );
          })(),
        );
      } else {
        return new Error(undefined);
      }
    },
  );
}

function is_websocket_upgrade(request) {
  let _block;
  let $ = $request.get_header(request, "upgrade");
  if ($ instanceof Ok) {
    let value = $[0];
    _block = $string.lowercase(value) === "websocket";
  } else {
    _block = false;
  }
  let upgrade_is_websocket = _block;
  let _block$1;
  let $1 = $request.get_header(request, "connection");
  if ($1 instanceof Ok) {
    let value = $1[0];
    _block$1 = $list.any(
      $string.split(value, ","),
      (token) => { return $string.lowercase($string.trim(token)) === "upgrade"; },
    );
  } else {
    _block$1 = false;
  }
  let connection_has_upgrade = _block$1;
  return upgrade_is_websocket && connection_has_upgrade;
}
