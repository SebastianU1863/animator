//# sourceMappingURL=socket.mjs.map
import * as $charlist from "../../../gleam_erlang/gleam/erlang/charlist.mjs";
import * as $process from "../../../gleam_erlang/gleam/erlang/process.mjs";
import * as $bytes_tree from "../../../gleam_stdlib/gleam/bytes_tree.mjs";
import * as $dynamic from "../../../gleam_stdlib/gleam/dynamic.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "../../gleam.mjs";

export class Closed extends $CustomType {}
export const SocketReason$Closed$const = new Closed();
export const SocketReason$Closed = () => SocketReason$Closed$const;
export const SocketReason$isClosed = (value) => value instanceof Closed;

export class Timeout extends $CustomType {}
export const SocketReason$Timeout$const = new Timeout();
export const SocketReason$Timeout = () => SocketReason$Timeout$const;
export const SocketReason$isTimeout = (value) => value instanceof Timeout;

export class Badarg extends $CustomType {}
export const SocketReason$Badarg$const = new Badarg();
export const SocketReason$Badarg = () => SocketReason$Badarg$const;
export const SocketReason$isBadarg = (value) => value instanceof Badarg;

export class Terminated extends $CustomType {}
export const SocketReason$Terminated$const = new Terminated();
export const SocketReason$Terminated = () => SocketReason$Terminated$const;
export const SocketReason$isTerminated = (value) => value instanceof Terminated;

export class Eaddrinuse extends $CustomType {}
export const SocketReason$Eaddrinuse$const = new Eaddrinuse();
export const SocketReason$Eaddrinuse = () => SocketReason$Eaddrinuse$const;
export const SocketReason$isEaddrinuse = (value) => value instanceof Eaddrinuse;

export class Eaddrnotavail extends $CustomType {}
export const SocketReason$Eaddrnotavail$const = new Eaddrnotavail();
export const SocketReason$Eaddrnotavail = () =>
  SocketReason$Eaddrnotavail$const;
export const SocketReason$isEaddrnotavail = (value) =>
  value instanceof Eaddrnotavail;

export class Eafnosupport extends $CustomType {}
export const SocketReason$Eafnosupport$const = new Eafnosupport();
export const SocketReason$Eafnosupport = () => SocketReason$Eafnosupport$const;
export const SocketReason$isEafnosupport = (value) =>
  value instanceof Eafnosupport;

export class Ealready extends $CustomType {}
export const SocketReason$Ealready$const = new Ealready();
export const SocketReason$Ealready = () => SocketReason$Ealready$const;
export const SocketReason$isEalready = (value) => value instanceof Ealready;

export class Econnaborted extends $CustomType {}
export const SocketReason$Econnaborted$const = new Econnaborted();
export const SocketReason$Econnaborted = () => SocketReason$Econnaborted$const;
export const SocketReason$isEconnaborted = (value) =>
  value instanceof Econnaborted;

export class Econnrefused extends $CustomType {}
export const SocketReason$Econnrefused$const = new Econnrefused();
export const SocketReason$Econnrefused = () => SocketReason$Econnrefused$const;
export const SocketReason$isEconnrefused = (value) =>
  value instanceof Econnrefused;

export class Econnreset extends $CustomType {}
export const SocketReason$Econnreset$const = new Econnreset();
export const SocketReason$Econnreset = () => SocketReason$Econnreset$const;
export const SocketReason$isEconnreset = (value) => value instanceof Econnreset;

export class Edestaddrreq extends $CustomType {}
export const SocketReason$Edestaddrreq$const = new Edestaddrreq();
export const SocketReason$Edestaddrreq = () => SocketReason$Edestaddrreq$const;
export const SocketReason$isEdestaddrreq = (value) =>
  value instanceof Edestaddrreq;

export class Ehostdown extends $CustomType {}
export const SocketReason$Ehostdown$const = new Ehostdown();
export const SocketReason$Ehostdown = () => SocketReason$Ehostdown$const;
export const SocketReason$isEhostdown = (value) => value instanceof Ehostdown;

export class Ehostunreach extends $CustomType {}
export const SocketReason$Ehostunreach$const = new Ehostunreach();
export const SocketReason$Ehostunreach = () => SocketReason$Ehostunreach$const;
export const SocketReason$isEhostunreach = (value) =>
  value instanceof Ehostunreach;

export class Einprogress extends $CustomType {}
export const SocketReason$Einprogress$const = new Einprogress();
export const SocketReason$Einprogress = () => SocketReason$Einprogress$const;
export const SocketReason$isEinprogress = (value) =>
  value instanceof Einprogress;

export class Eisconn extends $CustomType {}
export const SocketReason$Eisconn$const = new Eisconn();
export const SocketReason$Eisconn = () => SocketReason$Eisconn$const;
export const SocketReason$isEisconn = (value) => value instanceof Eisconn;

export class Emsgsize extends $CustomType {}
export const SocketReason$Emsgsize$const = new Emsgsize();
export const SocketReason$Emsgsize = () => SocketReason$Emsgsize$const;
export const SocketReason$isEmsgsize = (value) => value instanceof Emsgsize;

export class Enetdown extends $CustomType {}
export const SocketReason$Enetdown$const = new Enetdown();
export const SocketReason$Enetdown = () => SocketReason$Enetdown$const;
export const SocketReason$isEnetdown = (value) => value instanceof Enetdown;

export class Enetunreach extends $CustomType {}
export const SocketReason$Enetunreach$const = new Enetunreach();
export const SocketReason$Enetunreach = () => SocketReason$Enetunreach$const;
export const SocketReason$isEnetunreach = (value) =>
  value instanceof Enetunreach;

export class Enopkg extends $CustomType {}
export const SocketReason$Enopkg$const = new Enopkg();
export const SocketReason$Enopkg = () => SocketReason$Enopkg$const;
export const SocketReason$isEnopkg = (value) => value instanceof Enopkg;

export class Enoprotoopt extends $CustomType {}
export const SocketReason$Enoprotoopt$const = new Enoprotoopt();
export const SocketReason$Enoprotoopt = () => SocketReason$Enoprotoopt$const;
export const SocketReason$isEnoprotoopt = (value) =>
  value instanceof Enoprotoopt;

export class Enotconn extends $CustomType {}
export const SocketReason$Enotconn$const = new Enotconn();
export const SocketReason$Enotconn = () => SocketReason$Enotconn$const;
export const SocketReason$isEnotconn = (value) => value instanceof Enotconn;

export class Enotty extends $CustomType {}
export const SocketReason$Enotty$const = new Enotty();
export const SocketReason$Enotty = () => SocketReason$Enotty$const;
export const SocketReason$isEnotty = (value) => value instanceof Enotty;

export class Enotsock extends $CustomType {}
export const SocketReason$Enotsock$const = new Enotsock();
export const SocketReason$Enotsock = () => SocketReason$Enotsock$const;
export const SocketReason$isEnotsock = (value) => value instanceof Enotsock;

export class Eproto extends $CustomType {}
export const SocketReason$Eproto$const = new Eproto();
export const SocketReason$Eproto = () => SocketReason$Eproto$const;
export const SocketReason$isEproto = (value) => value instanceof Eproto;

export class Eprotonosupport extends $CustomType {}
export const SocketReason$Eprotonosupport$const = new Eprotonosupport();
export const SocketReason$Eprotonosupport = () =>
  SocketReason$Eprotonosupport$const;
export const SocketReason$isEprotonosupport = (value) =>
  value instanceof Eprotonosupport;

export class Eprototype extends $CustomType {}
export const SocketReason$Eprototype$const = new Eprototype();
export const SocketReason$Eprototype = () => SocketReason$Eprototype$const;
export const SocketReason$isEprototype = (value) => value instanceof Eprototype;

export class Esocktnosupport extends $CustomType {}
export const SocketReason$Esocktnosupport$const = new Esocktnosupport();
export const SocketReason$Esocktnosupport = () =>
  SocketReason$Esocktnosupport$const;
export const SocketReason$isEsocktnosupport = (value) =>
  value instanceof Esocktnosupport;

export class Etimedout extends $CustomType {}
export const SocketReason$Etimedout$const = new Etimedout();
export const SocketReason$Etimedout = () => SocketReason$Etimedout$const;
export const SocketReason$isEtimedout = (value) => value instanceof Etimedout;

export class Ewouldblock extends $CustomType {}
export const SocketReason$Ewouldblock$const = new Ewouldblock();
export const SocketReason$Ewouldblock = () => SocketReason$Ewouldblock$const;
export const SocketReason$isEwouldblock = (value) =>
  value instanceof Ewouldblock;

export class Exbadport extends $CustomType {}
export const SocketReason$Exbadport$const = new Exbadport();
export const SocketReason$Exbadport = () => SocketReason$Exbadport$const;
export const SocketReason$isExbadport = (value) => value instanceof Exbadport;

export class Exbadseq extends $CustomType {}
export const SocketReason$Exbadseq$const = new Exbadseq();
export const SocketReason$Exbadseq = () => SocketReason$Exbadseq$const;
export const SocketReason$isExbadseq = (value) => value instanceof Exbadseq;

export class Read extends $CustomType {}
export const Shutdown$Read$const = new Read();
export const Shutdown$Read = () => Shutdown$Read$const;
export const Shutdown$isRead = (value) => value instanceof Read;

export class Write extends $CustomType {}
export const Shutdown$Write$const = new Write();
export const Shutdown$Write = () => Shutdown$Write$const;
export const Shutdown$isWrite = (value) => value instanceof Write;

export class ReadWrite extends $CustomType {}
export const Shutdown$ReadWrite$const = new ReadWrite();
export const Shutdown$ReadWrite = () => Shutdown$ReadWrite$const;
export const Shutdown$isReadWrite = (value) => value instanceof ReadWrite;

export class Once extends $CustomType {}
export const ActiveMode$Once$const = new Once();
export const ActiveMode$Once = () => ActiveMode$Once$const;
export const ActiveMode$isOnce = (value) => value instanceof Once;

export class Passive extends $CustomType {}
export const ActiveMode$Passive$const = new Passive();
export const ActiveMode$Passive = () => ActiveMode$Passive$const;
export const ActiveMode$isPassive = (value) => value instanceof Passive;

export class Count extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const ActiveMode$Count = ($0) => new Count($0);
export const ActiveMode$isCount = (value) => value instanceof Count;
export const ActiveMode$Count$0 = (value) => value[0];

export class Active extends $CustomType {}
export const ActiveMode$Active$const = new Active();
export const ActiveMode$Active = () => ActiveMode$Active$const;
export const ActiveMode$isActive = (value) => value instanceof Active;

export class Binary extends $CustomType {}
export const PacketMode$Binary$const = new Binary();
export const PacketMode$Binary = () => PacketMode$Binary$const;
export const PacketMode$isBinary = (value) => value instanceof Binary;

export class VerifyPeer extends $CustomType {}
export const VerifyMode$VerifyPeer$const = new VerifyPeer();
export const VerifyMode$VerifyPeer = () => VerifyMode$VerifyPeer$const;
export const VerifyMode$isVerifyPeer = (value) => value instanceof VerifyPeer;

export class VerifyNone extends $CustomType {}
export const VerifyMode$VerifyNone$const = new VerifyNone();
export const VerifyMode$VerifyNone = () => VerifyMode$VerifyNone$const;
export const VerifyMode$isVerifyNone = (value) => value instanceof VerifyNone;

export class ActiveMode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$ActiveMode = ($0) => new ActiveMode($0);
export const Option$isActiveMode = (value) => value instanceof ActiveMode;
export const Option$ActiveMode$0 = (value) => value[0];

export class Mode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$Mode = ($0) => new Mode($0);
export const Option$isMode = (value) => value instanceof Mode;
export const Option$Mode$0 = (value) => value[0];

/**
 * In milliseconds.
 */
export class SendTimeout extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$SendTimeout = ($0) => new SendTimeout($0);
export const Option$isSendTimeout = (value) => value instanceof SendTimeout;
export const Option$SendTimeout$0 = (value) => value[0];

export class SendTimeoutClose extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$SendTimeoutClose = ($0) => new SendTimeoutClose($0);
export const Option$isSendTimeoutClose = (value) =>
  value instanceof SendTimeoutClose;
export const Option$SendTimeoutClose$0 = (value) => value[0];

export class Reuseaddr extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$Reuseaddr = ($0) => new Reuseaddr($0);
export const Option$isReuseaddr = (value) => value instanceof Reuseaddr;
export const Option$Reuseaddr$0 = (value) => value[0];

/**
 * Disable Nagle's algorithm.
 */
export class Nodelay extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$Nodelay = ($0) => new Nodelay($0);
export const Option$isNodelay = (value) => value instanceof Nodelay;
export const Option$Nodelay$0 = (value) => value[0];

export class Verify extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$Verify = ($0) => new Verify($0);
export const Option$isVerify = (value) => value instanceof Verify;
export const Option$Verify$0 = (value) => value[0];

export class Cacerts extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$Cacerts = ($0) => new Cacerts($0);
export const Option$isCacerts = (value) => value instanceof Cacerts;
export const Option$Cacerts$0 = (value) => value[0];

export class CustomizeHostnameCheck extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$CustomizeHostnameCheck = ($0) =>
  new CustomizeHostnameCheck($0);
export const Option$isCustomizeHostnameCheck = (value) =>
  value instanceof CustomizeHostnameCheck;
export const Option$CustomizeHostnameCheck$0 = (value) => value[0];

export class ServerNameIndication extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Option$ServerNameIndication = ($0) => new ServerNameIndication($0);
export const Option$isServerNameIndication = (value) =>
  value instanceof ServerNameIndication;
export const Option$ServerNameIndication$0 = (value) => value[0];

export class Tcp extends $CustomType {}
export const Transport$Tcp$const = new Tcp();
export const Transport$Tcp = () => Transport$Tcp$const;
export const Transport$isTcp = (value) => value instanceof Tcp;

export class Ssl extends $CustomType {}
export const Transport$Ssl$const = new Ssl();
export const Transport$Ssl = () => Transport$Ssl$const;
export const Transport$isSsl = (value) => value instanceof Ssl;

/**
 * Default options for a WebSocket client.
 */
export const default_options = /* @__PURE__ */ listPrepend(
  /* @__PURE__ */ new ActiveMode(ActiveMode$Passive$const),
  listPrepend(
    /* @__PURE__ */ new Mode(PacketMode$Binary$const),
    listPrepend(
      /* @__PURE__ */ new SendTimeout(30_000),
      listPrepend(
        /* @__PURE__ */ new SendTimeoutClose(true),
        listPrepend(
          /* @__PURE__ */ new Reuseaddr(true),
          listPrepend(/* @__PURE__ */ new Nodelay(true), $List$Empty$const),
        ),
      ),
    ),
  ),
);

/**
 * Convert a socket error reason to a human-readable string.
 */
export function reason_to_string(reason) {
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
