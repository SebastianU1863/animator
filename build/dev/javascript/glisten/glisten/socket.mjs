//# sourceMappingURL=socket.mjs.map
import { CustomType as $CustomType } from "../gleam.mjs";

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

export class Eacces extends $CustomType {}
export const SocketReason$Eacces$const = new Eacces();
export const SocketReason$Eacces = () => SocketReason$Eacces$const;
export const SocketReason$isEacces = (value) => value instanceof Eacces;

export class Eagain extends $CustomType {}
export const SocketReason$Eagain$const = new Eagain();
export const SocketReason$Eagain = () => SocketReason$Eagain$const;
export const SocketReason$isEagain = (value) => value instanceof Eagain;

export class Ebadf extends $CustomType {}
export const SocketReason$Ebadf$const = new Ebadf();
export const SocketReason$Ebadf = () => SocketReason$Ebadf$const;
export const SocketReason$isEbadf = (value) => value instanceof Ebadf;

export class Ebadmsg extends $CustomType {}
export const SocketReason$Ebadmsg$const = new Ebadmsg();
export const SocketReason$Ebadmsg = () => SocketReason$Ebadmsg$const;
export const SocketReason$isEbadmsg = (value) => value instanceof Ebadmsg;

export class Ebusy extends $CustomType {}
export const SocketReason$Ebusy$const = new Ebusy();
export const SocketReason$Ebusy = () => SocketReason$Ebusy$const;
export const SocketReason$isEbusy = (value) => value instanceof Ebusy;

export class Edeadlk extends $CustomType {}
export const SocketReason$Edeadlk$const = new Edeadlk();
export const SocketReason$Edeadlk = () => SocketReason$Edeadlk$const;
export const SocketReason$isEdeadlk = (value) => value instanceof Edeadlk;

export class Edeadlock extends $CustomType {}
export const SocketReason$Edeadlock$const = new Edeadlock();
export const SocketReason$Edeadlock = () => SocketReason$Edeadlock$const;
export const SocketReason$isEdeadlock = (value) => value instanceof Edeadlock;

export class Edquot extends $CustomType {}
export const SocketReason$Edquot$const = new Edquot();
export const SocketReason$Edquot = () => SocketReason$Edquot$const;
export const SocketReason$isEdquot = (value) => value instanceof Edquot;

export class Eexist extends $CustomType {}
export const SocketReason$Eexist$const = new Eexist();
export const SocketReason$Eexist = () => SocketReason$Eexist$const;
export const SocketReason$isEexist = (value) => value instanceof Eexist;

export class Efault extends $CustomType {}
export const SocketReason$Efault$const = new Efault();
export const SocketReason$Efault = () => SocketReason$Efault$const;
export const SocketReason$isEfault = (value) => value instanceof Efault;

export class Efbig extends $CustomType {}
export const SocketReason$Efbig$const = new Efbig();
export const SocketReason$Efbig = () => SocketReason$Efbig$const;
export const SocketReason$isEfbig = (value) => value instanceof Efbig;

export class Eftype extends $CustomType {}
export const SocketReason$Eftype$const = new Eftype();
export const SocketReason$Eftype = () => SocketReason$Eftype$const;
export const SocketReason$isEftype = (value) => value instanceof Eftype;

export class Eintr extends $CustomType {}
export const SocketReason$Eintr$const = new Eintr();
export const SocketReason$Eintr = () => SocketReason$Eintr$const;
export const SocketReason$isEintr = (value) => value instanceof Eintr;

export class Einval extends $CustomType {}
export const SocketReason$Einval$const = new Einval();
export const SocketReason$Einval = () => SocketReason$Einval$const;
export const SocketReason$isEinval = (value) => value instanceof Einval;

export class Eio extends $CustomType {}
export const SocketReason$Eio$const = new Eio();
export const SocketReason$Eio = () => SocketReason$Eio$const;
export const SocketReason$isEio = (value) => value instanceof Eio;

export class Eisdir extends $CustomType {}
export const SocketReason$Eisdir$const = new Eisdir();
export const SocketReason$Eisdir = () => SocketReason$Eisdir$const;
export const SocketReason$isEisdir = (value) => value instanceof Eisdir;

export class Eloop extends $CustomType {}
export const SocketReason$Eloop$const = new Eloop();
export const SocketReason$Eloop = () => SocketReason$Eloop$const;
export const SocketReason$isEloop = (value) => value instanceof Eloop;

export class Emfile extends $CustomType {}
export const SocketReason$Emfile$const = new Emfile();
export const SocketReason$Emfile = () => SocketReason$Emfile$const;
export const SocketReason$isEmfile = (value) => value instanceof Emfile;

export class Emlink extends $CustomType {}
export const SocketReason$Emlink$const = new Emlink();
export const SocketReason$Emlink = () => SocketReason$Emlink$const;
export const SocketReason$isEmlink = (value) => value instanceof Emlink;

export class Emultihop extends $CustomType {}
export const SocketReason$Emultihop$const = new Emultihop();
export const SocketReason$Emultihop = () => SocketReason$Emultihop$const;
export const SocketReason$isEmultihop = (value) => value instanceof Emultihop;

export class Enametoolong extends $CustomType {}
export const SocketReason$Enametoolong$const = new Enametoolong();
export const SocketReason$Enametoolong = () => SocketReason$Enametoolong$const;
export const SocketReason$isEnametoolong = (value) =>
  value instanceof Enametoolong;

export class Enfile extends $CustomType {}
export const SocketReason$Enfile$const = new Enfile();
export const SocketReason$Enfile = () => SocketReason$Enfile$const;
export const SocketReason$isEnfile = (value) => value instanceof Enfile;

export class Enobufs extends $CustomType {}
export const SocketReason$Enobufs$const = new Enobufs();
export const SocketReason$Enobufs = () => SocketReason$Enobufs$const;
export const SocketReason$isEnobufs = (value) => value instanceof Enobufs;

export class Enodev extends $CustomType {}
export const SocketReason$Enodev$const = new Enodev();
export const SocketReason$Enodev = () => SocketReason$Enodev$const;
export const SocketReason$isEnodev = (value) => value instanceof Enodev;

export class Enolck extends $CustomType {}
export const SocketReason$Enolck$const = new Enolck();
export const SocketReason$Enolck = () => SocketReason$Enolck$const;
export const SocketReason$isEnolck = (value) => value instanceof Enolck;

export class Enolink extends $CustomType {}
export const SocketReason$Enolink$const = new Enolink();
export const SocketReason$Enolink = () => SocketReason$Enolink$const;
export const SocketReason$isEnolink = (value) => value instanceof Enolink;

export class Enoent extends $CustomType {}
export const SocketReason$Enoent$const = new Enoent();
export const SocketReason$Enoent = () => SocketReason$Enoent$const;
export const SocketReason$isEnoent = (value) => value instanceof Enoent;

export class Enomem extends $CustomType {}
export const SocketReason$Enomem$const = new Enomem();
export const SocketReason$Enomem = () => SocketReason$Enomem$const;
export const SocketReason$isEnomem = (value) => value instanceof Enomem;

export class Enospc extends $CustomType {}
export const SocketReason$Enospc$const = new Enospc();
export const SocketReason$Enospc = () => SocketReason$Enospc$const;
export const SocketReason$isEnospc = (value) => value instanceof Enospc;

export class Enosr extends $CustomType {}
export const SocketReason$Enosr$const = new Enosr();
export const SocketReason$Enosr = () => SocketReason$Enosr$const;
export const SocketReason$isEnosr = (value) => value instanceof Enosr;

export class Enostr extends $CustomType {}
export const SocketReason$Enostr$const = new Enostr();
export const SocketReason$Enostr = () => SocketReason$Enostr$const;
export const SocketReason$isEnostr = (value) => value instanceof Enostr;

export class Enosys extends $CustomType {}
export const SocketReason$Enosys$const = new Enosys();
export const SocketReason$Enosys = () => SocketReason$Enosys$const;
export const SocketReason$isEnosys = (value) => value instanceof Enosys;

export class Enotblk extends $CustomType {}
export const SocketReason$Enotblk$const = new Enotblk();
export const SocketReason$Enotblk = () => SocketReason$Enotblk$const;
export const SocketReason$isEnotblk = (value) => value instanceof Enotblk;

export class Enotdir extends $CustomType {}
export const SocketReason$Enotdir$const = new Enotdir();
export const SocketReason$Enotdir = () => SocketReason$Enotdir$const;
export const SocketReason$isEnotdir = (value) => value instanceof Enotdir;

export class Enotsup extends $CustomType {}
export const SocketReason$Enotsup$const = new Enotsup();
export const SocketReason$Enotsup = () => SocketReason$Enotsup$const;
export const SocketReason$isEnotsup = (value) => value instanceof Enotsup;

export class Enxio extends $CustomType {}
export const SocketReason$Enxio$const = new Enxio();
export const SocketReason$Enxio = () => SocketReason$Enxio$const;
export const SocketReason$isEnxio = (value) => value instanceof Enxio;

export class Eopnotsupp extends $CustomType {}
export const SocketReason$Eopnotsupp$const = new Eopnotsupp();
export const SocketReason$Eopnotsupp = () => SocketReason$Eopnotsupp$const;
export const SocketReason$isEopnotsupp = (value) => value instanceof Eopnotsupp;

export class Eoverflow extends $CustomType {}
export const SocketReason$Eoverflow$const = new Eoverflow();
export const SocketReason$Eoverflow = () => SocketReason$Eoverflow$const;
export const SocketReason$isEoverflow = (value) => value instanceof Eoverflow;

export class Eperm extends $CustomType {}
export const SocketReason$Eperm$const = new Eperm();
export const SocketReason$Eperm = () => SocketReason$Eperm$const;
export const SocketReason$isEperm = (value) => value instanceof Eperm;

export class Epipe extends $CustomType {}
export const SocketReason$Epipe$const = new Epipe();
export const SocketReason$Epipe = () => SocketReason$Epipe$const;
export const SocketReason$isEpipe = (value) => value instanceof Epipe;

export class Erange extends $CustomType {}
export const SocketReason$Erange$const = new Erange();
export const SocketReason$Erange = () => SocketReason$Erange$const;
export const SocketReason$isErange = (value) => value instanceof Erange;

export class Erofs extends $CustomType {}
export const SocketReason$Erofs$const = new Erofs();
export const SocketReason$Erofs = () => SocketReason$Erofs$const;
export const SocketReason$isErofs = (value) => value instanceof Erofs;

export class Espipe extends $CustomType {}
export const SocketReason$Espipe$const = new Espipe();
export const SocketReason$Espipe = () => SocketReason$Espipe$const;
export const SocketReason$isEspipe = (value) => value instanceof Espipe;

export class Esrch extends $CustomType {}
export const SocketReason$Esrch$const = new Esrch();
export const SocketReason$Esrch = () => SocketReason$Esrch$const;
export const SocketReason$isEsrch = (value) => value instanceof Esrch;

export class Estale extends $CustomType {}
export const SocketReason$Estale$const = new Estale();
export const SocketReason$Estale = () => SocketReason$Estale$const;
export const SocketReason$isEstale = (value) => value instanceof Estale;

export class Etxtbsy extends $CustomType {}
export const SocketReason$Etxtbsy$const = new Etxtbsy();
export const SocketReason$Etxtbsy = () => SocketReason$Etxtbsy$const;
export const SocketReason$isEtxtbsy = (value) => value instanceof Etxtbsy;

export class Exdev extends $CustomType {}
export const SocketReason$Exdev$const = new Exdev();
export const SocketReason$Exdev = () => SocketReason$Exdev$const;
export const SocketReason$isExdev = (value) => value instanceof Exdev;

export function reason_to_string(reason) {
  if (reason instanceof Closed) {
    return "Closed";
  } else if (reason instanceof Timeout) {
    return "Timeout";
  } else if (reason instanceof Badarg) {
    return "Badarg";
  } else if (reason instanceof Terminated) {
    return "Terminated";
  } else if (reason instanceof Eaddrinuse) {
    return "Eaddrinuse";
  } else if (reason instanceof Eaddrnotavail) {
    return "Eaddrnotavail";
  } else if (reason instanceof Eafnosupport) {
    return "Eafnosupport";
  } else if (reason instanceof Ealready) {
    return "Ealready";
  } else if (reason instanceof Econnaborted) {
    return "Econnaborted";
  } else if (reason instanceof Econnrefused) {
    return "Econnrefused";
  } else if (reason instanceof Econnreset) {
    return "Econnreset";
  } else if (reason instanceof Edestaddrreq) {
    return "Edestaddrreq";
  } else if (reason instanceof Ehostdown) {
    return "Ehostdown";
  } else if (reason instanceof Ehostunreach) {
    return "Ehostunreach";
  } else if (reason instanceof Einprogress) {
    return "Einprogress";
  } else if (reason instanceof Eisconn) {
    return "Eisconn";
  } else if (reason instanceof Emsgsize) {
    return "Emsgsize";
  } else if (reason instanceof Enetdown) {
    return "Enetdown";
  } else if (reason instanceof Enetunreach) {
    return "Enetunreach";
  } else if (reason instanceof Enopkg) {
    return "Enopkg";
  } else if (reason instanceof Enoprotoopt) {
    return "Enoprotoopt";
  } else if (reason instanceof Enotconn) {
    return "Enotconn";
  } else if (reason instanceof Enotty) {
    return "Enotty";
  } else if (reason instanceof Enotsock) {
    return "Enotsock";
  } else if (reason instanceof Eproto) {
    return "Eproto";
  } else if (reason instanceof Eprotonosupport) {
    return "Eprotonosupport";
  } else if (reason instanceof Eprototype) {
    return "Eprototype";
  } else if (reason instanceof Esocktnosupport) {
    return "Esocktnosupport";
  } else if (reason instanceof Etimedout) {
    return "Etimedout";
  } else if (reason instanceof Ewouldblock) {
    return "Ewouldblock";
  } else if (reason instanceof Exbadport) {
    return "Exbadport";
  } else if (reason instanceof Exbadseq) {
    return "Exbadseq";
  } else if (reason instanceof Eacces) {
    return "Eacces";
  } else if (reason instanceof Eagain) {
    return "Eagain";
  } else if (reason instanceof Ebadf) {
    return "Ebadf";
  } else if (reason instanceof Ebadmsg) {
    return "Ebadmsg";
  } else if (reason instanceof Ebusy) {
    return "Ebusy";
  } else if (reason instanceof Edeadlk) {
    return "Edeadlk";
  } else if (reason instanceof Edeadlock) {
    return "Edeadlock";
  } else if (reason instanceof Edquot) {
    return "Edquot";
  } else if (reason instanceof Eexist) {
    return "Eexist";
  } else if (reason instanceof Efault) {
    return "Efault";
  } else if (reason instanceof Efbig) {
    return "Efbig";
  } else if (reason instanceof Eftype) {
    return "Eftype";
  } else if (reason instanceof Eintr) {
    return "Eintr";
  } else if (reason instanceof Einval) {
    return "Einval";
  } else if (reason instanceof Eio) {
    return "Eio";
  } else if (reason instanceof Eisdir) {
    return "Eisdir";
  } else if (reason instanceof Eloop) {
    return "Eloop";
  } else if (reason instanceof Emfile) {
    return "Emfile";
  } else if (reason instanceof Emlink) {
    return "Emlink";
  } else if (reason instanceof Emultihop) {
    return "Emultihop";
  } else if (reason instanceof Enametoolong) {
    return "Enametoolong";
  } else if (reason instanceof Enfile) {
    return "Enfile";
  } else if (reason instanceof Enobufs) {
    return "Enobufs";
  } else if (reason instanceof Enodev) {
    return "Enodev";
  } else if (reason instanceof Enolck) {
    return "Enolck";
  } else if (reason instanceof Enolink) {
    return "Enolink";
  } else if (reason instanceof Enoent) {
    return "Enoent";
  } else if (reason instanceof Enomem) {
    return "Enomem";
  } else if (reason instanceof Enospc) {
    return "Enospc";
  } else if (reason instanceof Enosr) {
    return "Enosr";
  } else if (reason instanceof Enostr) {
    return "Enostr";
  } else if (reason instanceof Enosys) {
    return "Enosys";
  } else if (reason instanceof Enotblk) {
    return "Enotblk";
  } else if (reason instanceof Enotdir) {
    return "Enotdir";
  } else if (reason instanceof Enotsup) {
    return "Enotsup";
  } else if (reason instanceof Enxio) {
    return "Enxio";
  } else if (reason instanceof Eopnotsupp) {
    return "Eopnotsupp";
  } else if (reason instanceof Eoverflow) {
    return "Eoverflow";
  } else if (reason instanceof Eperm) {
    return "Eperm";
  } else if (reason instanceof Epipe) {
    return "Epipe";
  } else if (reason instanceof Erange) {
    return "Erange";
  } else if (reason instanceof Erofs) {
    return "Erofs";
  } else if (reason instanceof Espipe) {
    return "Espipe";
  } else if (reason instanceof Esrch) {
    return "Esrch";
  } else if (reason instanceof Estale) {
    return "Estale";
  } else if (reason instanceof Etxtbsy) {
    return "Etxtbsy";
  } else {
    return "Exdev";
  }
}
