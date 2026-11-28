//# sourceMappingURL=websocks.mjs.map
import * as $crypto from "../gleam_crypto/gleam/crypto.mjs";
import * as $atom from "../gleam_erlang/gleam/erlang/atom.mjs";
import * as $bit_array from "../gleam_stdlib/gleam/bit_array.mjs";
import * as $bool from "../gleam_stdlib/gleam/bool.mjs";
import * as $bytes_tree from "../gleam_stdlib/gleam/bytes_tree.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Error,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  toBitArray,
} from "./gleam.mjs";

/**
 * Endpoint initiates connections
 */
export class Client extends $CustomType {}
export const Role$Client$const = new Client();
export const Role$Client = () => Role$Client$const;
export const Role$isClient = (value) => value instanceof Client;

/**
 * Endpoint accepts connections
 */
export class Server extends $CustomType {}
export const Role$Server$const = new Server();
export const Role$Server = () => Role$Server$const;
export const Role$isServer = (value) => value instanceof Server;

export class CompressionExtensions extends $CustomType {
  constructor(client_no_context_takeover, client_max_window_bits, server_no_context_takeover, server_max_window_bits) {
    super();
    this.client_no_context_takeover = client_no_context_takeover;
    this.client_max_window_bits = client_max_window_bits;
    this.server_no_context_takeover = server_no_context_takeover;
    this.server_max_window_bits = server_max_window_bits;
  }
}
export const CompressionExtensions$CompressionExtensions = (client_no_context_takeover, client_max_window_bits, server_no_context_takeover, server_max_window_bits) =>
  new CompressionExtensions(client_no_context_takeover,
  client_max_window_bits,
  server_no_context_takeover,
  server_max_window_bits);
export const CompressionExtensions$isCompressionExtensions = (value) =>
  value instanceof CompressionExtensions;
export const CompressionExtensions$CompressionExtensions$client_no_context_takeover = (value) =>
  value.client_no_context_takeover;
export const CompressionExtensions$CompressionExtensions$0 = (value) =>
  value.client_no_context_takeover;
export const CompressionExtensions$CompressionExtensions$client_max_window_bits = (value) =>
  value.client_max_window_bits;
export const CompressionExtensions$CompressionExtensions$1 = (value) =>
  value.client_max_window_bits;
export const CompressionExtensions$CompressionExtensions$server_no_context_takeover = (value) =>
  value.server_no_context_takeover;
export const CompressionExtensions$CompressionExtensions$2 = (value) =>
  value.server_no_context_takeover;
export const CompressionExtensions$CompressionExtensions$server_max_window_bits = (value) =>
  value.server_max_window_bits;
export const CompressionExtensions$CompressionExtensions$3 = (value) =>
  value.server_max_window_bits;

class Disabled extends $CustomType {}
const Compression$Disabled$const = new Disabled();

class Enabled extends $CustomType {
  constructor(inflate_context, inflate_window_bits, deflate_context, deflate_window_bits, reset_on_compress, reset_on_decompress) {
    super();
    this.inflate_context = inflate_context;
    this.inflate_window_bits = inflate_window_bits;
    this.deflate_context = deflate_context;
    this.deflate_window_bits = deflate_window_bits;
    this.reset_on_compress = reset_on_compress;
    this.reset_on_decompress = reset_on_decompress;
  }
}

class Sync extends $CustomType {}
const Flush$Sync$const = new Sync();

class Deflated extends $CustomType {}
const Deflated$Deflated$const = new Deflated();

class Default extends $CustomType {}
const Default$Default$const = new Default();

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

class NotFragmented extends $CustomType {}
const Fragmentation$NotFragmented$const = new NotFragmented();

class Fragmenting extends $CustomType {
  constructor(frame_builder, accumulated_payload, accumulated_size, compressed) {
    super();
    this.frame_builder = frame_builder;
    this.accumulated_payload = accumulated_payload;
    this.accumulated_size = accumulated_size;
    this.compressed = compressed;
  }
}

class Context extends $CustomType {
  constructor(role, limits, compression, buffer, fragmentation) {
    super();
    this.role = role;
    this.limits = limits;
    this.compression = compression;
    this.buffer = buffer;
    this.fragmentation = fragmentation;
  }
}

/**
 * A continuation frame, used for fragmented messages.
 */
export class Continuation extends $CustomType {
  constructor(payload) {
    super();
    this.payload = payload;
  }
}
export const Frame$Continuation = (payload) => new Continuation(payload);
export const Frame$isContinuation = (value) => value instanceof Continuation;
export const Frame$Continuation$payload = (value) => value.payload;
export const Frame$Continuation$0 = (value) => value.payload;

/**
 * A text frame, containing UTF-8 encoded payload.
 */
export class Text extends $CustomType {
  constructor(payload) {
    super();
    this.payload = payload;
  }
}
export const Frame$Text = (payload) => new Text(payload);
export const Frame$isText = (value) => value instanceof Text;
export const Frame$Text$payload = (value) => value.payload;
export const Frame$Text$0 = (value) => value.payload;

/**
 * A binary frame, containing arbitrary binary data.
 */
export class Binary extends $CustomType {
  constructor(payload) {
    super();
    this.payload = payload;
  }
}
export const Frame$Binary = (payload) => new Binary(payload);
export const Frame$isBinary = (value) => value instanceof Binary;
export const Frame$Binary$payload = (value) => value.payload;
export const Frame$Binary$0 = (value) => value.payload;

/**
 * A control frame, controlling WebSocket connection.
 */
export class Control extends $CustomType {
  constructor(control) {
    super();
    this.control = control;
  }
}
export const Frame$Control = (control) => new Control(control);
export const Frame$isControl = (value) => value instanceof Control;
export const Frame$Control$control = (value) => value.control;
export const Frame$Control$0 = (value) => value.control;

/**
 * A ping control frame. Used for keepalive.
 */
export class Ping extends $CustomType {
  constructor(payload) {
    super();
    this.payload = payload;
  }
}
export const Control$Ping = (payload) => new Ping(payload);
export const Control$isPing = (value) => value instanceof Ping;
export const Control$Ping$payload = (value) => value.payload;
export const Control$Ping$0 = (value) => value.payload;

/**
 * A pong control frame. Response to ping.
 */
export class Pong extends $CustomType {
  constructor(payload) {
    super();
    this.payload = payload;
  }
}
export const Control$Pong = (payload) => new Pong(payload);
export const Control$isPong = (value) => value instanceof Pong;
export const Control$Pong$payload = (value) => value.payload;
export const Control$Pong$0 = (value) => value.payload;

/**
 * A close control frame. Contains the reason for closing if present.
 */
export class Close extends $CustomType {
  constructor(reason) {
    super();
    this.reason = reason;
  }
}
export const Control$Close = (reason) => new Close(reason);
export const Control$isClose = (value) => value instanceof Close;
export const Control$Close$reason = (value) => value.reason;
export const Control$Close$0 = (value) => value.reason;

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
 * The server encountered unexpected error.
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
 * A close frame carrying a status code and an optional description.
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

class ContinuationFragment extends $CustomType {
  constructor(payload, compressed) {
    super();
    this.payload = payload;
    this.compressed = compressed;
  }
}

class TextFragment extends $CustomType {
  constructor(payload, compressed) {
    super();
    this.payload = payload;
    this.compressed = compressed;
  }
}

class BinaryFragment extends $CustomType {
  constructor(payload, compressed) {
    super();
    this.payload = payload;
    this.compressed = compressed;
  }
}

class FragmentPayload extends $CustomType {
  constructor(fragment) {
    super();
    this.fragment = fragment;
  }
}

class ControlPayload extends $CustomType {
  constructor(control) {
    super();
    this.control = control;
  }
}

class Complete extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class Incomplete extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class Resolved extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

/**
 * The frame is invalid.
 */
export class InvalidFrame extends $CustomType {}
export const DecodeError$InvalidFrame$const = new InvalidFrame();
export const DecodeError$InvalidFrame = () => DecodeError$InvalidFrame$const;
export const DecodeError$isInvalidFrame = (value) =>
  value instanceof InvalidFrame;

/**
 * The data is not enough to decode the frame.
 */
export class NotEnoughData extends $CustomType {
  constructor(data) {
    super();
    this.data = data;
  }
}
export const DecodeError$NotEnoughData = (data) => new NotEnoughData(data);
export const DecodeError$isNotEnoughData = (value) =>
  value instanceof NotEnoughData;
export const DecodeError$NotEnoughData$data = (value) => value.data;
export const DecodeError$NotEnoughData$0 = (value) => value.data;

/**
 * The frame declares a payload larger than the context's `max_frame_size`.
 */
export class FrameTooLarge extends $CustomType {
  constructor(length, limit) {
    super();
    this.length = length;
    this.limit = limit;
  }
}
export const DecodeError$FrameTooLarge = (length, limit) =>
  new FrameTooLarge(length, limit);
export const DecodeError$isFrameTooLarge = (value) =>
  value instanceof FrameTooLarge;
export const DecodeError$FrameTooLarge$length = (value) => value.length;
export const DecodeError$FrameTooLarge$0 = (value) => value.length;
export const DecodeError$FrameTooLarge$limit = (value) => value.limit;
export const DecodeError$FrameTooLarge$1 = (value) => value.limit;

/**
 * The complete text frame payload is not UTF-8.
 */
export class NotUtf8 extends $CustomType {}
export const ResolveError$NotUtf8$const = new NotUtf8();
export const ResolveError$NotUtf8 = () => ResolveError$NotUtf8$const;
export const ResolveError$isNotUtf8 = (value) => value instanceof NotUtf8;

/**
 * Receive continuation frame as the first frame in a fragmentation sequence.
 */
export class OrphanedContinuation extends $CustomType {}
export const ResolveError$OrphanedContinuation$const =
  new OrphanedContinuation();
export const ResolveError$OrphanedContinuation = () =>
  ResolveError$OrphanedContinuation$const;
export const ResolveError$isOrphanedContinuation = (value) =>
  value instanceof OrphanedContinuation;

/**
 * Receive complete text/binary frame when resolving fragmented frame.
 */
export class FragmentationInterrupted extends $CustomType {}
export const ResolveError$FragmentationInterrupted$const =
  new FragmentationInterrupted();
export const ResolveError$FragmentationInterrupted = () =>
  ResolveError$FragmentationInterrupted$const;
export const ResolveError$isFragmentationInterrupted = (value) =>
  value instanceof FragmentationInterrupted;

/**
 * Receive incomplete text/binary frame when resolving fragmented frame.
 */
export class ConcurrentFragmentation extends $CustomType {}
export const ResolveError$ConcurrentFragmentation$const =
  new ConcurrentFragmentation();
export const ResolveError$ConcurrentFragmentation = () =>
  ResolveError$ConcurrentFragmentation$const;
export const ResolveError$isConcurrentFragmentation = (value) =>
  value instanceof ConcurrentFragmentation;

/**
 * The fragments accumulated past the context's `max_message_size`.
 */
export class MessageTooLarge extends $CustomType {
  constructor(size, limit) {
    super();
    this.size = size;
    this.limit = limit;
  }
}
export const ResolveError$MessageTooLarge = (size, limit) =>
  new MessageTooLarge(size, limit);
export const ResolveError$isMessageTooLarge = (value) =>
  value instanceof MessageTooLarge;
export const ResolveError$MessageTooLarge$size = (value) => value.size;
export const ResolveError$MessageTooLarge$0 = (value) => value.size;
export const ResolveError$MessageTooLarge$limit = (value) => value.limit;
export const ResolveError$MessageTooLarge$1 = (value) => value.limit;

/**
 * The payload is not a valid deflate stream, or inflating it would exceed
 * the context's `max_message_size`.
 */
export class DecompressionFailed extends $CustomType {}
export const ResolveError$DecompressionFailed$const = new DecompressionFailed();
export const ResolveError$DecompressionFailed = () =>
  ResolveError$DecompressionFailed$const;
export const ResolveError$isDecompressionFailed = (value) =>
  value instanceof DecompressionFailed;

/**
 * Frame decoding failed with the given decode error.
 */
export class DecodeFailed extends $CustomType {
  constructor(reason) {
    super();
    this.reason = reason;
  }
}
export const ProcessError$DecodeFailed = (reason) => new DecodeFailed(reason);
export const ProcessError$isDecodeFailed = (value) =>
  value instanceof DecodeFailed;
export const ProcessError$DecodeFailed$reason = (value) => value.reason;
export const ProcessError$DecodeFailed$0 = (value) => value.reason;

/**
 * Frame resolution failed with the given resolve error.
 */
export class ResolveFailed extends $CustomType {
  constructor(reason) {
    super();
    this.reason = reason;
  }
}
export const ProcessError$ResolveFailed = (reason) => new ResolveFailed(reason);
export const ProcessError$isResolveFailed = (value) =>
  value instanceof ResolveFailed;
export const ProcessError$ResolveFailed$reason = (value) => value.reason;
export const ProcessError$ResolveFailed$0 = (value) => value.reason;

/**
 * The buffer holds no further complete frame. Its leftover bytes are kept in
 * the returned context, to be joined with the next read.
 */
export class MoreData extends $CustomType {
  constructor(context) {
    super();
    this.context = context;
  }
}
export const Decoded$MoreData = (context) => new MoreData(context);
export const Decoded$isMoreData = (value) => value instanceof MoreData;
export const Decoded$MoreData$context = (value) => value.context;
export const Decoded$MoreData$0 = (value) => value.context;

/**
 * A frame, with fragmentation reassembled and compression applied.
 */
export class Decoded extends $CustomType {
  constructor(frame, context) {
    super();
    this.frame = frame;
    this.context = context;
  }
}
export const Decoded$Decoded = (frame, context) => new Decoded(frame, context);
export const Decoded$isDecoded = (value) => value instanceof Decoded;
export const Decoded$Decoded$frame = (value) => value.frame;
export const Decoded$Decoded$0 = (value) => value.frame;
export const Decoded$Decoded$context = (value) => value.context;
export const Decoded$Decoded$1 = (value) => value.context;

/**
 * Sequence of characters that is used to compute the `Sec-WebSocket-Accept`
 * header during the handshake.
 */
export const magic_string = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

const default_extensions = /* @__PURE__ */ new CompressionExtensions(
  false,
  Option$None$const,
  false,
  Option$None$const,
);

/**
 * 16 MiB per frame, 64 MiB per reassembled message. Use `with_limits` function
 * to override the limits.
 */
export const default_limits = /* @__PURE__ */ new Limits(16_777_216, 67_108_864);

/**
 * Generates a random WebSocket key for the `Sec-WebSocket-Key` header.
 * Used by clients during the handshake.
 *
 * ### Example
 *
 * ```gleam
 * websocks.websocket_key()
 * // => "dGhlIHNhbXBsZSBub25jZQ=="
 * ```
 */
export function websocket_key() {
  let _pipe = $crypto.strong_random_bytes(16);
  return $bit_array.base64_encode(_pipe, true);
}

/**
 * Computes the value of the `Sec-WebSocket-Accept` header during the handshake.
 * Requires `Sec-WebSocket-Key` header value to be present.
 *
 * ### Example
 *
 * ```gleam
 * websocks.compute_accept("dGhlIHNhbXBsZSBub25jZQ==")
 * // => "s3pPLMBiTxaQ9kYGzzhZRbK+xOo="
 * ```
 */
export function compute_accept(key) {
  let _pipe = $string.append(key, magic_string);
  let _pipe$1 = $bit_array.from_string(_pipe);
  let _pipe$2 = ((_capture) => {
    return $crypto.hash($crypto.HashAlgorithm$Sha1$const, _capture);
  })(_pipe$1);
  return $bit_array.base64_encode(_pipe$2, true);
}

/**
 * Splits a `Sec-WebSocket-Extensions` header value into its tokens. Offers are
 * separated by commas and parameters by semicolons, and either may be padded
 * with whitespace, which is why splitting the header belongs here rather than in
 * the caller.
 * 
 * @ignore
 */
function extension_tokens(header) {
  let _pipe = header;
  let _pipe$1 = $string.replace(_pipe, ",", ";");
  let _pipe$2 = $string.split(_pipe$1, ";");
  return $list.filter_map(
    _pipe$2,
    (token) => {
      let $ = $string.trim(token);
      if ($ === "") {
        return new Error(undefined);
      } else {
        let token$1 = $;
        return new Ok($string.lowercase(token$1));
      }
    },
  );
}

/**
 * Checks whether a `Sec-WebSocket-Extensions` header value offers
 * `permessage-deflate`.
 *
 * ### Example
 *
 * ```gleam
 * let header =
 *   request.get_header(req, "sec-websocket-extensions")
 *   |> result.unwrap("")
 * // => "permessage-deflate; client_no_context_takeover"
 *
 * websocks.has_deflate(header)
 * // => True
 * ```
 */
export function has_deflate(header) {
  let _pipe = extension_tokens(header);
  return $list.contains(_pipe, "permessage-deflate");
}

/**
 * Parses compression extension parameters out of a `Sec-WebSocket-Extensions`
 * header value. Extracts context takeover settings as well as window bits.
 *
 * Note that a header offering several alternatives is read as one set of
 * parameters rather than as competing offers to choose between.
 *
 * ### Example
 *
 * ```gleam
 * let header =
 *   "permessage-deflate; client_no_context_takeover; client_max_window_bits=15"
 *
 * websocks.get_compression_extensions(header)
 * // => CompressionExtensions(
 * //      client_no_context_takeover: True,
 * //      client_max_window_bits: Some(15),
 * //      server_no_context_takeover: False,
 * //      server_max_window_bits: None,
 * //    )
 * ```
 */
export function get_compression_extensions(header) {
  return $list.fold(
    extension_tokens(header),
    default_extensions,
    (acc, token) => {
      if (token === "client_no_context_takeover") {
        return new CompressionExtensions(
          true,
          acc.client_max_window_bits,
          acc.server_no_context_takeover,
          acc.server_max_window_bits,
        );
      } else if (token.startsWith("client_max_window_bits=")) {
        let bits = token.slice(23);
        let client_max_window_bits = $option.from_result($int.parse(bits));
        return new CompressionExtensions(
          acc.client_no_context_takeover,
          client_max_window_bits,
          acc.server_no_context_takeover,
          acc.server_max_window_bits,
        );
      } else if (token === "server_no_context_takeover") {
        return new CompressionExtensions(
          acc.client_no_context_takeover,
          acc.client_max_window_bits,
          true,
          acc.server_max_window_bits,
        );
      } else if (token.startsWith("server_max_window_bits=")) {
        let bits = token.slice(23);
        let server_max_window_bits = $option.from_result($int.parse(bits));
        return new CompressionExtensions(
          acc.client_no_context_takeover,
          acc.client_max_window_bits,
          acc.server_no_context_takeover,
          server_max_window_bits,
        );
      } else {
        return acc;
      }
    },
  );
}

function repeat_mask(loop$mask, loop$payload_length) {
  while (true) {
    let mask = loop$mask;
    let payload_length = loop$payload_length;
    let $ = $bit_array.byte_size(mask);
    let mask_length = $;
    if (mask_length >= payload_length) {
      let _pipe = $bit_array.slice(mask, 0, payload_length);
      return $result.unwrap(_pipe, toBitArray([]));
    } else {
      loop$mask = toBitArray([mask, mask]);
      loop$payload_length = payload_length;
    }
  }
}

/**
 * Replaces the context's buffering limits. Call before any frames are 
 * processed.
 *
 * ### Example
 *
 * ```gleam
 * websocks.create_context(None, websocks.Server)
 * |> websocks.with_limits(websocks.Limits(
 *   max_frame_size: 65_536,
 *   max_message_size: 1_048_576,
 * ))
 * ```
 */
export function with_limits(context, limits) {
  return new Context(
    context.role,
    limits,
    context.compression,
    context.buffer,
    context.fragmentation,
  );
}

function update_buffer(context, data) {
  return new Context(
    context.role,
    context.limits,
    context.compression,
    data,
    context.fragmentation,
  );
}

function prepend_buffer(context, data) {
  let $ = context.buffer;
  if ($.bitSize === 0) {
    return data;
  } else {
    let buffer = $;
    return toBitArray([buffer, data]);
  }
}

function join_fragments(fragments) {
  let _pipe = fragments;
  let _pipe$1 = $list.reverse(_pipe);
  return $bit_array.concat(_pipe$1);
}

function close_code_to_int(code) {
  if (code instanceof NormalClosure) {
    return 1000;
  } else if (code instanceof GoingAway) {
    return 1001;
  } else if (code instanceof ProtocolError) {
    return 1002;
  } else if (code instanceof UnsupportedData) {
    return 1003;
  } else if (code instanceof InvalidPayloadData) {
    return 1007;
  } else if (code instanceof PolicyViolation) {
    return 1008;
  } else if (code instanceof MessageTooBig) {
    return 1009;
  } else if (code instanceof MandatoryExtension) {
    return 1010;
  } else if (code instanceof InternalError) {
    return 1011;
  } else if (code instanceof ServiceRestart) {
    return 1012;
  } else if (code instanceof TryAgainLater) {
    return 1013;
  } else if (code instanceof BadGateway) {
    return 1014;
  } else {
    let code$1 = code.code;
    return code$1;
  }
}

function close_code_from_int(code) {
  if (code === 1000) {
    return new Ok(CloseCode$NormalClosure$const);
  } else if (code === 1001) {
    return new Ok(CloseCode$GoingAway$const);
  } else if (code === 1002) {
    return new Ok(CloseCode$ProtocolError$const);
  } else if (code === 1003) {
    return new Ok(CloseCode$UnsupportedData$const);
  } else if (code === 1007) {
    return new Ok(CloseCode$InvalidPayloadData$const);
  } else if (code === 1008) {
    return new Ok(CloseCode$PolicyViolation$const);
  } else if (code === 1009) {
    return new Ok(CloseCode$MessageTooBig$const);
  } else if (code === 1010) {
    return new Ok(CloseCode$MandatoryExtension$const);
  } else if (code === 1011) {
    return new Ok(CloseCode$InternalError$const);
  } else if (code === 1012) {
    return new Ok(CloseCode$ServiceRestart$const);
  } else if (code === 1013) {
    return new Ok(CloseCode$TryAgainLater$const);
  } else if (code === 1014) {
    return new Ok(CloseCode$BadGateway$const);
  } else {
    let code$1 = code;
    if ((code$1 >= 3000) && (code$1 <= 4999)) {
      return new Ok(new ApplicationCode(code$1));
    } else {
      return new Error(undefined);
    }
  }
}

/**
 * Adds a read to the context's buffer, ready to be drained by `next_frame`.
 */
export function push_data(context, data) {
  return update_buffer(context, prepend_buffer(context, data));
}

function check_message_size(context, size) {
  let $ = size > context.limits.max_message_size;
  if ($) {
    return new Error(new MessageTooLarge(size, context.limits.max_message_size));
  } else {
    return new Ok(undefined);
  }
}

function begin_fragmentation(context, frame_builder, payload, compressed) {
  let accumulated_size = $bit_array.byte_size(payload);
  return $result.try$(
    check_message_size(context, accumulated_size),
    (_) => {
      return new Ok(
        [
          Option$None$const,
          new Context(
            context.role,
            context.limits,
            context.compression,
            context.buffer,
            new Fragmenting(
              frame_builder,
              listPrepend(payload, $List$Empty$const),
              accumulated_size,
              compressed,
            ),
          ),
        ],
      );
    },
  );
}

export function extract_accumulating_frame(context) {
  let $ = context.fragmentation;
  if ($ instanceof NotFragmented) {
    return new Error(undefined);
  } else {
    let frame_builder = $.frame_builder;
    let accumulated_payload = $.accumulated_payload;
    return new Ok(frame_builder(join_fragments(accumulated_payload)));
  }
}

export function extract_buffer(context) {
  return context.buffer;
}

export function is_empty_context(context) {
  if (context.fragmentation instanceof NotFragmented) {
    return true;
  } else {
    return false;
  }
}
