//# sourceMappingURL=collie.mjs.map
import * as $exception from "../exception/exception.mjs";
import * as $crypto from "../gleam_crypto/gleam/crypto.mjs";
import * as $charlist from "../gleam_erlang/gleam/erlang/charlist.mjs";
import * as $process from "../gleam_erlang/gleam/erlang/process.mjs";
import * as $http from "../gleam_http/gleam/http.mjs";
import * as $request from "../gleam_http/gleam/http/request.mjs";
import * as $response from "../gleam_http/gleam/http/response.mjs";
import * as $actor from "../gleam_otp/gleam/otp/actor.mjs";
import * as $factory from "../gleam_otp/gleam/otp/factory_supervisor.mjs";
import * as $supervision from "../gleam_otp/gleam/otp/supervision.mjs";
import * as $bytes_tree from "../gleam_stdlib/gleam/bytes_tree.mjs";
import * as $dynamic from "../gleam_stdlib/gleam/dynamic.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $logging from "../logging/logging.mjs";
import * as $websocks from "../websocks/websocks.mjs";
import * as $http_ from "./collie/internal/http.mjs";
import * as $socket from "./collie/internal/socket.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

class Continue extends $CustomType {
  constructor(state, selector) {
    super();
    this.state = state;
    this.selector = selector;
  }
}

class NormalStop extends $CustomType {}
const Next$NormalStop$const = new NormalStop();

class AbnormalStop extends $CustomType {
  constructor(reason) {
    super();
    this.reason = reason;
  }
}

class Initialised extends $CustomType {
  constructor(state, selector, return$) {
    super();
    this.state = state;
    this.selector = selector;
    this.return = return$;
  }
}

/**
 * Indicates that text frame has been received.
 */
export class Text extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Message$Text = ($0) => new Text($0);
export const Message$isText = (value) => value instanceof Text;
export const Message$Text$0 = (value) => value[0];

/**
 * Indicates that binary frame has been received.
 */
export class Binary extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Message$Binary = ($0) => new Binary($0);
export const Message$isBinary = (value) => value instanceof Binary;
export const Message$Binary$0 = (value) => value[0];

/**
 * Indicates that user message has been received from WebSocket selector.
 */
export class User extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Message$User = ($0) => new User($0);
export const Message$isUser = (value) => value instanceof User;
export const Message$User$0 = (value) => value[0];

class Connection extends $CustomType {
  constructor(transport, socket, context) {
    super();
    this.transport = transport;
    this.socket = socket;
    this.context = context;
  }
}

/**
 * Connection was closed by the remote peer.
 */
export class Closed extends $CustomType {}
export const SocketReason$Closed$const = new Closed();
export const SocketReason$Closed = () => SocketReason$Closed$const;
export const SocketReason$isClosed = (value) => value instanceof Closed;

/**
 * Operation exceeded the specified timeout.
 */
export class Timeout extends $CustomType {}
export const SocketReason$Timeout$const = new Timeout();
export const SocketReason$Timeout = () => SocketReason$Timeout$const;
export const SocketReason$isTimeout = (value) => value instanceof Timeout;

/**
 * Invalid argument provided to socket operation.
 */
export class Badarg extends $CustomType {}
export const SocketReason$Badarg$const = new Badarg();
export const SocketReason$Badarg = () => SocketReason$Badarg$const;
export const SocketReason$isBadarg = (value) => value instanceof Badarg;

/**
 * Process was terminated.
 */
export class Terminated extends $CustomType {}
export const SocketReason$Terminated$const = new Terminated();
export const SocketReason$Terminated = () => SocketReason$Terminated$const;
export const SocketReason$isTerminated = (value) => value instanceof Terminated;

/**
 * Address is already in use.
 */
export class Eaddrinuse extends $CustomType {}
export const SocketReason$Eaddrinuse$const = new Eaddrinuse();
export const SocketReason$Eaddrinuse = () => SocketReason$Eaddrinuse$const;
export const SocketReason$isEaddrinuse = (value) => value instanceof Eaddrinuse;

/**
 * Requested address is not available.
 */
export class Eaddrnotavail extends $CustomType {}
export const SocketReason$Eaddrnotavail$const = new Eaddrnotavail();
export const SocketReason$Eaddrnotavail = () =>
  SocketReason$Eaddrnotavail$const;
export const SocketReason$isEaddrnotavail = (value) =>
  value instanceof Eaddrnotavail;

/**
 * Address family is not supported.
 */
export class Eafnosupport extends $CustomType {}
export const SocketReason$Eafnosupport$const = new Eafnosupport();
export const SocketReason$Eafnosupport = () => SocketReason$Eafnosupport$const;
export const SocketReason$isEafnosupport = (value) =>
  value instanceof Eafnosupport;

/**
 * Connection attempt is already in progress.
 */
export class Ealready extends $CustomType {}
export const SocketReason$Ealready$const = new Ealready();
export const SocketReason$Ealready = () => SocketReason$Ealready$const;
export const SocketReason$isEalready = (value) => value instanceof Ealready;

/**
 * Connection was aborted by the system.
 */
export class Econnaborted extends $CustomType {}
export const SocketReason$Econnaborted$const = new Econnaborted();
export const SocketReason$Econnaborted = () => SocketReason$Econnaborted$const;
export const SocketReason$isEconnaborted = (value) =>
  value instanceof Econnaborted;

/**
 * Connection was refused by the remote host.
 */
export class Econnrefused extends $CustomType {}
export const SocketReason$Econnrefused$const = new Econnrefused();
export const SocketReason$Econnrefused = () => SocketReason$Econnrefused$const;
export const SocketReason$isEconnrefused = (value) =>
  value instanceof Econnrefused;

/**
 * Connection was reset by the remote peer.
 */
export class Econnreset extends $CustomType {}
export const SocketReason$Econnreset$const = new Econnreset();
export const SocketReason$Econnreset = () => SocketReason$Econnreset$const;
export const SocketReason$isEconnreset = (value) => value instanceof Econnreset;

/**
 * Destination address is required.
 */
export class Edestaddrreq extends $CustomType {}
export const SocketReason$Edestaddrreq$const = new Edestaddrreq();
export const SocketReason$Edestaddrreq = () => SocketReason$Edestaddrreq$const;
export const SocketReason$isEdestaddrreq = (value) =>
  value instanceof Edestaddrreq;

/**
 * Remote host is down.
 */
export class Ehostdown extends $CustomType {}
export const SocketReason$Ehostdown$const = new Ehostdown();
export const SocketReason$Ehostdown = () => SocketReason$Ehostdown$const;
export const SocketReason$isEhostdown = (value) => value instanceof Ehostdown;

/**
 * Remote host is unreachable.
 */
export class Ehostunreach extends $CustomType {}
export const SocketReason$Ehostunreach$const = new Ehostunreach();
export const SocketReason$Ehostunreach = () => SocketReason$Ehostunreach$const;
export const SocketReason$isEhostunreach = (value) =>
  value instanceof Ehostunreach;

/**
 * Operation is currently in progress.
 */
export class Einprogress extends $CustomType {}
export const SocketReason$Einprogress$const = new Einprogress();
export const SocketReason$Einprogress = () => SocketReason$Einprogress$const;
export const SocketReason$isEinprogress = (value) =>
  value instanceof Einprogress;

/**
 * Socket is already connected.
 */
export class Eisconn extends $CustomType {}
export const SocketReason$Eisconn$const = new Eisconn();
export const SocketReason$Eisconn = () => SocketReason$Eisconn$const;
export const SocketReason$isEisconn = (value) => value instanceof Eisconn;

/**
 * Message size is too large.
 */
export class Emsgsize extends $CustomType {}
export const SocketReason$Emsgsize$const = new Emsgsize();
export const SocketReason$Emsgsize = () => SocketReason$Emsgsize$const;
export const SocketReason$isEmsgsize = (value) => value instanceof Emsgsize;

/**
 * Network is down.
 */
export class Enetdown extends $CustomType {}
export const SocketReason$Enetdown$const = new Enetdown();
export const SocketReason$Enetdown = () => SocketReason$Enetdown$const;
export const SocketReason$isEnetdown = (value) => value instanceof Enetdown;

/**
 * Network is unreachable.
 */
export class Enetunreach extends $CustomType {}
export const SocketReason$Enetunreach$const = new Enetunreach();
export const SocketReason$Enetunreach = () => SocketReason$Enetunreach$const;
export const SocketReason$isEnetunreach = (value) =>
  value instanceof Enetunreach;

/**
 * Required package is not installed.
 */
export class Enopkg extends $CustomType {}
export const SocketReason$Enopkg$const = new Enopkg();
export const SocketReason$Enopkg = () => SocketReason$Enopkg$const;
export const SocketReason$isEnopkg = (value) => value instanceof Enopkg;

/**
 * Protocol option is not available.
 */
export class Enoprotoopt extends $CustomType {}
export const SocketReason$Enoprotoopt$const = new Enoprotoopt();
export const SocketReason$Enoprotoopt = () => SocketReason$Enoprotoopt$const;
export const SocketReason$isEnoprotoopt = (value) =>
  value instanceof Enoprotoopt;

/**
 * Socket is not connected.
 */
export class Enotconn extends $CustomType {}
export const SocketReason$Enotconn$const = new Enotconn();
export const SocketReason$Enotconn = () => SocketReason$Enotconn$const;
export const SocketReason$isEnotconn = (value) => value instanceof Enotconn;

/**
 * Inappropriate I/O control operation.
 */
export class Enotty extends $CustomType {}
export const SocketReason$Enotty$const = new Enotty();
export const SocketReason$Enotty = () => SocketReason$Enotty$const;
export const SocketReason$isEnotty = (value) => value instanceof Enotty;

/**
 * File descriptor is not a socket.
 */
export class Enotsock extends $CustomType {}
export const SocketReason$Enotsock$const = new Enotsock();
export const SocketReason$Enotsock = () => SocketReason$Enotsock$const;
export const SocketReason$isEnotsock = (value) => value instanceof Enotsock;

/**
 * Protocol error occurred.
 */
export class Eproto extends $CustomType {}
export const SocketReason$Eproto$const = new Eproto();
export const SocketReason$Eproto = () => SocketReason$Eproto$const;
export const SocketReason$isEproto = (value) => value instanceof Eproto;

/**
 * Protocol is not supported.
 */
export class Eprotonosupport extends $CustomType {}
export const SocketReason$Eprotonosupport$const = new Eprotonosupport();
export const SocketReason$Eprotonosupport = () =>
  SocketReason$Eprotonosupport$const;
export const SocketReason$isEprotonosupport = (value) =>
  value instanceof Eprotonosupport;

/**
 * Protocol type is incorrect for socket.
 */
export class Eprototype extends $CustomType {}
export const SocketReason$Eprototype$const = new Eprototype();
export const SocketReason$Eprototype = () => SocketReason$Eprototype$const;
export const SocketReason$isEprototype = (value) => value instanceof Eprototype;

/**
 * Socket type is not supported.
 */
export class Esocktnosupport extends $CustomType {}
export const SocketReason$Esocktnosupport$const = new Esocktnosupport();
export const SocketReason$Esocktnosupport = () =>
  SocketReason$Esocktnosupport$const;
export const SocketReason$isEsocktnosupport = (value) =>
  value instanceof Esocktnosupport;

/**
 * Connection attempt timed out.
 */
export class Etimedout extends $CustomType {}
export const SocketReason$Etimedout$const = new Etimedout();
export const SocketReason$Etimedout = () => SocketReason$Etimedout$const;
export const SocketReason$isEtimedout = (value) => value instanceof Etimedout;

/**
 * Operation would block in non-blocking mode.
 */
export class Ewouldblock extends $CustomType {}
export const SocketReason$Ewouldblock$const = new Ewouldblock();
export const SocketReason$Ewouldblock = () => SocketReason$Ewouldblock$const;
export const SocketReason$isEwouldblock = (value) =>
  value instanceof Ewouldblock;

/**
 * Invalid port number.
 */
export class Exbadport extends $CustomType {}
export const SocketReason$Exbadport$const = new Exbadport();
export const SocketReason$Exbadport = () => SocketReason$Exbadport$const;
export const SocketReason$isExbadport = (value) => value instanceof Exbadport;

/**
 * Invalid sequence number.
 */
export class Exbadseq extends $CustomType {}
export const SocketReason$Exbadseq$const = new Exbadseq();
export const SocketReason$Exbadseq = () => SocketReason$Exbadseq$const;
export const SocketReason$isExbadseq = (value) => value instanceof Exbadseq;

/**
 * The connection successfully completed its purpose and is closing normally.
 */
export class NormalClosure extends $CustomType {}
export const CloseCode$NormalClosure$const = new NormalClosure();
export const CloseCode$NormalClosure = () => CloseCode$NormalClosure$const;
export const CloseCode$isNormalClosure = (value) =>
  value instanceof NormalClosure;

/**
 * The endpoint is going away, either due to server shutdown or browser
 * navigation.
 */
export class GoingAway extends $CustomType {}
export const CloseCode$GoingAway$const = new GoingAway();
export const CloseCode$GoingAway = () => CloseCode$GoingAway$const;
export const CloseCode$isGoingAway = (value) => value instanceof GoingAway;

/**
 * A WebSocket protocol violation was detected.
 */
export class ProtocolError extends $CustomType {}
export const CloseCode$ProtocolError$const = new ProtocolError();
export const CloseCode$ProtocolError = () => CloseCode$ProtocolError$const;
export const CloseCode$isProtocolError = (value) =>
  value instanceof ProtocolError;

/**
 * The endpoint received data it cannot accept.
 */
export class UnsupportedData extends $CustomType {}
export const CloseCode$UnsupportedData$const = new UnsupportedData();
export const CloseCode$UnsupportedData = () => CloseCode$UnsupportedData$const;
export const CloseCode$isUnsupportedData = (value) =>
  value instanceof UnsupportedData;

/**
 * The message data doesn’t match the declared type.
 */
export class InvalidPayloadData extends $CustomType {}
export const CloseCode$InvalidPayloadData$const = new InvalidPayloadData();
export const CloseCode$InvalidPayloadData = () =>
  CloseCode$InvalidPayloadData$const;
export const CloseCode$isInvalidPayloadData = (value) =>
  value instanceof InvalidPayloadData;

/**
 * Generic status for policy violations when no other code applies.
 */
export class PolicyViolation extends $CustomType {}
export const CloseCode$PolicyViolation$const = new PolicyViolation();
export const CloseCode$PolicyViolation = () => CloseCode$PolicyViolation$const;
export const CloseCode$isPolicyViolation = (value) =>
  value instanceof PolicyViolation;

/**
 * Message exceeds the maximum size the endpoint can handle.
 */
export class MessageTooBig extends $CustomType {}
export const CloseCode$MessageTooBig$const = new MessageTooBig();
export const CloseCode$MessageTooBig = () => CloseCode$MessageTooBig$const;
export const CloseCode$isMessageTooBig = (value) =>
  value instanceof MessageTooBig;

/**
 * The server encountered an unexpected condition preventing request
 * fulfillment.
 */
export class MandatoryExtension extends $CustomType {}
export const CloseCode$MandatoryExtension$const = new MandatoryExtension();
export const CloseCode$MandatoryExtension = () =>
  CloseCode$MandatoryExtension$const;
export const CloseCode$isMandatoryExtension = (value) =>
  value instanceof MandatoryExtension;

/**
 * The server encountered an unexpected error.
 */
export class InternalError extends $CustomType {}
export const CloseCode$InternalError$const = new InternalError();
export const CloseCode$InternalError = () => CloseCode$InternalError$const;
export const CloseCode$isInternalError = (value) =>
  value instanceof InternalError;

/**
 * Server is restarting.
 */
export class ServiceRestart extends $CustomType {}
export const CloseCode$ServiceRestart$const = new ServiceRestart();
export const CloseCode$ServiceRestart = () => CloseCode$ServiceRestart$const;
export const CloseCode$isServiceRestart = (value) =>
  value instanceof ServiceRestart;

/**
 * Temporary server overload.
 */
export class TryAgainLater extends $CustomType {}
export const CloseCode$TryAgainLater$const = new TryAgainLater();
export const CloseCode$TryAgainLater = () => CloseCode$TryAgainLater$const;
export const CloseCode$isTryAgainLater = (value) =>
  value instanceof TryAgainLater;

/**
 * Gateway/proxy received invalid response.
 */
export class BadGateway extends $CustomType {}
export const CloseCode$BadGateway$const = new BadGateway();
export const CloseCode$BadGateway = () => CloseCode$BadGateway$const;
export const CloseCode$isBadGateway = (value) => value instanceof BadGateway;

/**
 * An application-specific code, between 3000 and 4999.
 */
export class ApplicationCode extends $CustomType {
  constructor(code) {
    super();
    this.code = code;
  }
}
export const CloseCode$ApplicationCode = (code) => new ApplicationCode(code);
export const CloseCode$isApplicationCode = (value) =>
  value instanceof ApplicationCode;
export const CloseCode$ApplicationCode$code = (value) => value.code;
export const CloseCode$ApplicationCode$0 = (value) => value.code;

/**
 * A close frame with an empty payload.
 */
export class NoCloseReason extends $CustomType {}
export const CloseReason$NoCloseReason$const = new NoCloseReason();
export const CloseReason$NoCloseReason = () => CloseReason$NoCloseReason$const;
export const CloseReason$isNoCloseReason = (value) =>
  value instanceof NoCloseReason;

/**
 * A close frame carrying a status code and a description. The description
 * must not exceed 123 bytes.
 */
export class CloseReason extends $CustomType {
  constructor(code, reason) {
    super();
    this.code = code;
    this.reason = reason;
  }
}
export const CloseReason$CloseReason = (code, reason) =>
  new CloseReason(code, reason);
export const CloseReason$isCloseReason = (value) =>
  value instanceof CloseReason;
export const CloseReason$CloseReason$code = (value) => value.code;
export const CloseReason$CloseReason$0 = (value) => value.code;
export const CloseReason$CloseReason$reason = (value) => value.reason;
export const CloseReason$CloseReason$1 = (value) => value.reason;

export class Limits extends $CustomType {
  constructor(max_frame_size, max_message_size) {
    super();
    this.max_frame_size = max_frame_size;
    this.max_message_size = max_message_size;
  }
}
export const Limits$Limits = (max_frame_size, max_message_size) =>
  new Limits(max_frame_size, max_message_size);
export const Limits$isLimits = (value) => value instanceof Limits;
export const Limits$Limits$max_frame_size = (value) => value.max_frame_size;
export const Limits$Limits$0 = (value) => value.max_frame_size;
export const Limits$Limits$max_message_size = (value) => value.max_message_size;
export const Limits$Limits$1 = (value) => value.max_message_size;

class Builder extends $CustomType {
  constructor(request, named, connection_timeout, limits, initialise, handler, on_close) {
    super();
    this.request = request;
    this.named = named;
    this.connection_timeout = connection_timeout;
    this.limits = limits;
    this.initialise = initialise;
    this.handler = handler;
    this.on_close = on_close;
  }
}

class WebsocketState extends $CustomType {
  constructor(conn, user, context, handler, on_close) {
    super();
    this.conn = conn;
    this.user = user;
    this.context = context;
    this.handler = handler;
    this.on_close = on_close;
  }
}

class Packet extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class UserMessage extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class Passive extends $CustomType {}
const WebsocketMessage$Passive$const = new Passive();

class SocketError extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class Close extends $CustomType {}
const WebsocketMessage$Close$const = new Close();

class Tcp extends $CustomType {}
const SelectRecord$Tcp$const = new Tcp();

class Ssl extends $CustomType {}
const SelectRecord$Ssl$const = new Ssl();

class TcpClosed extends $CustomType {}
const SelectRecord$TcpClosed$const = new TcpClosed();

class SslClosed extends $CustomType {}
const SelectRecord$SslClosed$const = new SslClosed();

class TcpPassive extends $CustomType {}
const SelectRecord$TcpPassive$const = new TcpPassive();

class SslPassive extends $CustomType {}
const SelectRecord$SslPassive$const = new SslPassive();

class TcpError extends $CustomType {}
const SelectRecord$TcpError$const = new TcpError();

class SslError extends $CustomType {}
const SelectRecord$SslError$const = new SslError();

class ResolveState extends $CustomType {
  constructor(conn, handler, next, reason) {
    super();
    this.conn = conn;
    this.handler = handler;
    this.next = next;
    this.reason = reason;
  }
}

/**
 * 16 MiB per frame, 64 MiB per reassembled message. Use the `with_limits`
 * function to override them.
 */
export const default_limits = /* @__PURE__ */ new Limits(16_777_216, 67_108_864);

const socket_mode = /* @__PURE__ */ listPrepend(
  /* @__PURE__ */ new $socket.ActiveMode(/* @__PURE__ */ new $socket.Count(100)),
  $List$Empty$const,
);

/**
 * Instructs WebSocket connection to continue processing.
 */
export function continue$(state) {
  return new Continue(state, $option.Option$None$const);
}

/**
 * Instructs WebSocket connection to continue processing, with selector for
 * custom messages. New selector replaces any existing one that was previously
 * given.
 */
export function continue_with_selector(state, selector) {
  return new Continue(state, new $option.Some(selector));
}

/**
 * Instructs WebSocket connection to stop.
 */
export function stop() {
  return Next$NormalStop$const;
}

/**
 * Instructs WebSocket connection to stop with abnormal reason.
 */
export function stop_abnormal(reason) {
  return new AbnormalStop(reason);
}

/**
 * Takes the post-initialisation state. This state will be passed to the
 * `on_message` callback each time the message is received.
 */
export function initialised(state) {
  return new Initialised(state, $option.Option$None$const, undefined);
}

/**
 * Adds a selector to receive messages with.
 */
export function selecting(initialised, selector) {
  return new Initialised(
    initialised.state,
    new $option.Some(selector),
    initialised.return,
  );
}

/**
 * Adds the data to return to the parent process.
 */
export function returning(initialised, return$) {
  return new Initialised(initialised.state, initialised.selector, return$);
}

function to_socket_reason(reason) {
  if (reason instanceof $socket.Closed) {
    return SocketReason$Closed$const;
  } else if (reason instanceof $socket.Timeout) {
    return SocketReason$Timeout$const;
  } else if (reason instanceof $socket.Badarg) {
    return SocketReason$Badarg$const;
  } else if (reason instanceof $socket.Terminated) {
    return SocketReason$Terminated$const;
  } else if (reason instanceof $socket.Eaddrinuse) {
    return SocketReason$Eaddrinuse$const;
  } else if (reason instanceof $socket.Eaddrnotavail) {
    return SocketReason$Eaddrnotavail$const;
  } else if (reason instanceof $socket.Eafnosupport) {
    return SocketReason$Eafnosupport$const;
  } else if (reason instanceof $socket.Ealready) {
    return SocketReason$Ealready$const;
  } else if (reason instanceof $socket.Econnaborted) {
    return SocketReason$Econnaborted$const;
  } else if (reason instanceof $socket.Econnrefused) {
    return SocketReason$Econnrefused$const;
  } else if (reason instanceof $socket.Econnreset) {
    return SocketReason$Econnreset$const;
  } else if (reason instanceof $socket.Edestaddrreq) {
    return SocketReason$Edestaddrreq$const;
  } else if (reason instanceof $socket.Ehostdown) {
    return SocketReason$Ehostdown$const;
  } else if (reason instanceof $socket.Ehostunreach) {
    return SocketReason$Ehostunreach$const;
  } else if (reason instanceof $socket.Einprogress) {
    return SocketReason$Einprogress$const;
  } else if (reason instanceof $socket.Eisconn) {
    return SocketReason$Eisconn$const;
  } else if (reason instanceof $socket.Emsgsize) {
    return SocketReason$Emsgsize$const;
  } else if (reason instanceof $socket.Enetdown) {
    return SocketReason$Enetdown$const;
  } else if (reason instanceof $socket.Enetunreach) {
    return SocketReason$Enetunreach$const;
  } else if (reason instanceof $socket.Enopkg) {
    return SocketReason$Enopkg$const;
  } else if (reason instanceof $socket.Enoprotoopt) {
    return SocketReason$Enoprotoopt$const;
  } else if (reason instanceof $socket.Enotconn) {
    return SocketReason$Enotconn$const;
  } else if (reason instanceof $socket.Enotty) {
    return SocketReason$Enotty$const;
  } else if (reason instanceof $socket.Enotsock) {
    return SocketReason$Enotsock$const;
  } else if (reason instanceof $socket.Eproto) {
    return SocketReason$Eproto$const;
  } else if (reason instanceof $socket.Eprotonosupport) {
    return SocketReason$Eprotonosupport$const;
  } else if (reason instanceof $socket.Eprototype) {
    return SocketReason$Eprototype$const;
  } else if (reason instanceof $socket.Esocktnosupport) {
    return SocketReason$Esocktnosupport$const;
  } else if (reason instanceof $socket.Etimedout) {
    return SocketReason$Etimedout$const;
  } else if (reason instanceof $socket.Ewouldblock) {
    return SocketReason$Ewouldblock$const;
  } else if (reason instanceof $socket.Exbadport) {
    return SocketReason$Exbadport$const;
  } else {
    return SocketReason$Exbadseq$const;
  }
}

/**
 * Converts a socket error to a human-readable string.
 */
export function socket_reason_to_string(reason) {
  if (reason instanceof Closed) {
    return "connection closed";
  } else if (reason instanceof Timeout) {
    return "operation timed out";
  } else if (reason instanceof Badarg) {
    return "bad argument";
  } else if (reason instanceof Terminated) {
    return "process terminated";
  } else if (reason instanceof Eaddrinuse) {
    return "address already in use";
  } else if (reason instanceof Eaddrnotavail) {
    return "address not available";
  } else if (reason instanceof Eafnosupport) {
    return "address family not supported";
  } else if (reason instanceof Ealready) {
    return "operation already in progress";
  } else if (reason instanceof Econnaborted) {
    return "connection aborted";
  } else if (reason instanceof Econnrefused) {
    return "connection refused";
  } else if (reason instanceof Econnreset) {
    return "connection reset by peer";
  } else if (reason instanceof Edestaddrreq) {
    return "destination address required";
  } else if (reason instanceof Ehostdown) {
    return "host is down";
  } else if (reason instanceof Ehostunreach) {
    return "host is unreachable";
  } else if (reason instanceof Einprogress) {
    return "operation in progress";
  } else if (reason instanceof Eisconn) {
    return "already connected";
  } else if (reason instanceof Emsgsize) {
    return "message too long";
  } else if (reason instanceof Enetdown) {
    return "network is down";
  } else if (reason instanceof Enetunreach) {
    return "network is unreachable";
  } else if (reason instanceof Enopkg) {
    return "package not installed";
  } else if (reason instanceof Enoprotoopt) {
    return "protocol not available";
  } else if (reason instanceof Enotconn) {
    return "not connected";
  } else if (reason instanceof Enotty) {
    return "inappropriate ioctl for device";
  } else if (reason instanceof Enotsock) {
    return "not a socket";
  } else if (reason instanceof Eproto) {
    return "protocol error";
  } else if (reason instanceof Eprotonosupport) {
    return "protocol not supported";
  } else if (reason instanceof Eprototype) {
    return "wrong protocol type for socket";
  } else if (reason instanceof Esocktnosupport) {
    return "socket type not supported";
  } else if (reason instanceof Etimedout) {
    return "connection timed out";
  } else if (reason instanceof Ewouldblock) {
    return "operation would block";
  } else if (reason instanceof Exbadport) {
    return "bad port";
  } else {
    return "bad sequence";
  }
}

function to_close_code(code) {
  if (code instanceof $websocks.NormalClosure) {
    return CloseCode$NormalClosure$const;
  } else if (code instanceof $websocks.GoingAway) {
    return CloseCode$GoingAway$const;
  } else if (code instanceof $websocks.ProtocolError) {
    return CloseCode$ProtocolError$const;
  } else if (code instanceof $websocks.UnsupportedData) {
    return CloseCode$UnsupportedData$const;
  } else if (code instanceof $websocks.InvalidPayloadData) {
    return CloseCode$InvalidPayloadData$const;
  } else if (code instanceof $websocks.PolicyViolation) {
    return CloseCode$PolicyViolation$const;
  } else if (code instanceof $websocks.MessageTooBig) {
    return CloseCode$MessageTooBig$const;
  } else if (code instanceof $websocks.MandatoryExtension) {
    return CloseCode$MandatoryExtension$const;
  } else if (code instanceof $websocks.InternalError) {
    return CloseCode$InternalError$const;
  } else if (code instanceof $websocks.ServiceRestart) {
    return CloseCode$ServiceRestart$const;
  } else if (code instanceof $websocks.TryAgainLater) {
    return CloseCode$TryAgainLater$const;
  } else if (code instanceof $websocks.BadGateway) {
    return CloseCode$BadGateway$const;
  } else {
    let code$1 = code.code;
    return new ApplicationCode(code$1);
  }
}

function to_internal_close_code(code) {
  if (code instanceof NormalClosure) {
    return $websocks.CloseCode$NormalClosure$const;
  } else if (code instanceof GoingAway) {
    return $websocks.CloseCode$GoingAway$const;
  } else if (code instanceof ProtocolError) {
    return $websocks.CloseCode$ProtocolError$const;
  } else if (code instanceof UnsupportedData) {
    return $websocks.CloseCode$UnsupportedData$const;
  } else if (code instanceof InvalidPayloadData) {
    return $websocks.CloseCode$InvalidPayloadData$const;
  } else if (code instanceof PolicyViolation) {
    return $websocks.CloseCode$PolicyViolation$const;
  } else if (code instanceof MessageTooBig) {
    return $websocks.CloseCode$MessageTooBig$const;
  } else if (code instanceof MandatoryExtension) {
    return $websocks.CloseCode$MandatoryExtension$const;
  } else if (code instanceof InternalError) {
    return $websocks.CloseCode$InternalError$const;
  } else if (code instanceof ServiceRestart) {
    return $websocks.CloseCode$ServiceRestart$const;
  } else if (code instanceof TryAgainLater) {
    return $websocks.CloseCode$TryAgainLater$const;
  } else if (code instanceof BadGateway) {
    return $websocks.CloseCode$BadGateway$const;
  } else {
    let code$1 = code.code;
    return new $websocks.ApplicationCode(code$1);
  }
}

function to_close_reason(reason) {
  if (reason instanceof $websocks.NoCloseReason) {
    return CloseReason$NoCloseReason$const;
  } else {
    let code = reason.code;
    let reason$1 = reason.reason;
    return new CloseReason(to_close_code(code), reason$1);
  }
}

function to_internal_close_reason(reason) {
  if (reason instanceof NoCloseReason) {
    return $websocks.CloseReason$NoCloseReason$const;
  } else {
    let code = reason.code;
    let reason$1 = reason.reason;
    return new $websocks.CloseReason(to_internal_close_code(code), reason$1);
  }
}

/**
 * Converts a close code to a human-readable string.
 */
export function close_code_to_string(code) {
  if (code instanceof NormalClosure) {
    return "normal closure";
  } else if (code instanceof GoingAway) {
    return "going away";
  } else if (code instanceof ProtocolError) {
    return "protocol error";
  } else if (code instanceof UnsupportedData) {
    return "unsupported data";
  } else if (code instanceof InvalidPayloadData) {
    return "invalid payload data";
  } else if (code instanceof PolicyViolation) {
    return "policy violation";
  } else if (code instanceof MessageTooBig) {
    return "message too big";
  } else if (code instanceof MandatoryExtension) {
    return "mandatory extension";
  } else if (code instanceof InternalError) {
    return "internal error";
  } else if (code instanceof ServiceRestart) {
    return "service restart";
  } else if (code instanceof TryAgainLater) {
    return "try again later";
  } else if (code instanceof BadGateway) {
    return "bad gateway";
  } else {
    let code$1 = code.code;
    return "application close code " + $int.to_string(code$1);
  }
}

/**
 * Converts a close reason to a human-readable string.
 */
export function close_reason_to_string(reason) {
  if (reason instanceof NoCloseReason) {
    return "no close reason";
  } else {
    let $ = reason.reason;
    if ($ === "") {
      let code = reason.code;
      return close_code_to_string(code);
    } else {
      let code = reason.code;
      let reason$1 = $;
      return (close_code_to_string(code) + ": ") + reason$1;
    }
  }
}

/**
 * Creates a new builder to set up WebSocket client with default configuration
 * without a custom initialiser. Use `new_with_initialiser` to create a builder
 * with some initialisation logic that runs before the client starts handling
 * messages.
 */
export function new$(request, state) {
  return new Builder(
    request,
    $option.Option$None$const,
    5000,
    default_limits,
    (self) => {
      let _pipe = initialised(state);
      let _pipe$1 = returning(_pipe, self);
      return new Ok(_pipe$1);
    },
    (_, state, _1) => { return continue$(state); },
    (_, _1) => { return undefined; },
  );
}

/**
 * Creates a new builder to set up WebSocket client with a custom initialiser
 * that runs before the client starts handling messages.
 *
 * The actor's default subject is passed to the initialiser function. You can
 * use it to send custom messages via `to_user_message` or ignore it
 * completely.
 *
 * If a custom selector is given using the `selecting` function, this expands
 * the default selector to handle custom messages.
 */
export function new_with_initialiser(request, initialise) {
  return new Builder(
    request,
    $option.Option$None$const,
    5000,
    default_limits,
    initialise,
    (_, state, _1) => { return continue$(state); },
    (_, _1) => { return undefined; },
  );
}

/**
 * Sets the maximum amount of time for the handshake to happen in milliseconds.
 * The initialiser function also has `timeout + 1000` milliseconds to run.
 * Default value is `5000`.
 */
export function with_connection_timeout(builder, connection_timeout) {
  return new Builder(
    builder.request,
    builder.named,
    connection_timeout,
    builder.limits,
    builder.initialise,
    builder.handler,
    builder.on_close,
  );
}

/**
 * Sets the caps on how much data a single frame and a single reassembled
 * message may hold. A server that exceeds them closes the connection with
 * `MessageTooBig`. Defaults to `default_limits`.
 */
export function with_limits(builder, limits) {
  return new Builder(
    builder.request,
    builder.named,
    builder.connection_timeout,
    limits,
    builder.initialise,
    builder.handler,
    builder.on_close,
  );
}

/**
 * Provides a name for the client actor to be registered, enabling it to
 * receive messages via a named subject.
 */
export function named(builder, name) {
  return new Builder(
    builder.request,
    new $option.Some(name),
    builder.connection_timeout,
    builder.limits,
    builder.initialise,
    builder.handler,
    builder.on_close,
  );
}

/**
 * Sets the message handler for the client. The callback function will be
 * called each time the client receives a message. It must return an
 * instruction on how the WebSocket connection should proceed.
 */
export function on_message(builder, handler) {
  return new Builder(
    builder.request,
    builder.named,
    builder.connection_timeout,
    builder.limits,
    builder.initialise,
    handler,
    builder.on_close,
  );
}

/**
 * Sets the handler that is called when the connection is closed. The callback
 * accepts the last value for the state and the closing reason.
 */
export function on_close(builder, on_close) {
  return new Builder(
    builder.request,
    builder.named,
    builder.connection_timeout,
    builder.limits,
    builder.initialise,
    builder.handler,
    on_close,
  );
}

/**
 * Maps custom message to the `WebsocketMessage` opaque type, allowing to send
 * custom messages to the client's process.
 */
export function to_user_message(message) {
  return new UserMessage(message);
}

function new_resolve_state(state) {
  return new ResolveState(
    state.conn,
    state.handler,
    new Continue(state.user, $option.Option$None$const),
    $option.Option$None$const,
  );
}

function with_context(state, context) {
  let _block;
  let _record = state.conn;
  _block = new Connection(_record.transport, _record.socket, context);
  let conn = _block;
  return new WebsocketState(
    conn,
    state.user,
    context,
    state.handler,
    state.on_close,
  );
}
