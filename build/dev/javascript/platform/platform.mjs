//# sourceMappingURL=platform.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";
import { runtime as runtime_, os as os_, arch as arch_ } from "./platform_ffi.mjs";

export class Erlang extends $CustomType {}
export const Runtime$Erlang$const = new Erlang();
export const Runtime$Erlang = () => Runtime$Erlang$const;
export const Runtime$isErlang = (value) => value instanceof Erlang;

export class Node extends $CustomType {}
export const Runtime$Node$const = new Node();
export const Runtime$Node = () => Runtime$Node$const;
export const Runtime$isNode = (value) => value instanceof Node;

export class Bun extends $CustomType {}
export const Runtime$Bun$const = new Bun();
export const Runtime$Bun = () => Runtime$Bun$const;
export const Runtime$isBun = (value) => value instanceof Bun;

export class Deno extends $CustomType {}
export const Runtime$Deno$const = new Deno();
export const Runtime$Deno = () => Runtime$Deno$const;
export const Runtime$isDeno = (value) => value instanceof Deno;

export class Browser extends $CustomType {}
export const Runtime$Browser$const = new Browser();
export const Runtime$Browser = () => Runtime$Browser$const;
export const Runtime$isBrowser = (value) => value instanceof Browser;

export class OtherRuntime extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Runtime$OtherRuntime = ($0) => new OtherRuntime($0);
export const Runtime$isOtherRuntime = (value) => value instanceof OtherRuntime;
export const Runtime$OtherRuntime$0 = (value) => value[0];

export class Aix extends $CustomType {}
export const Os$Aix$const = new Aix();
export const Os$Aix = () => Os$Aix$const;
export const Os$isAix = (value) => value instanceof Aix;

export class Darwin extends $CustomType {}
export const Os$Darwin$const = new Darwin();
export const Os$Darwin = () => Os$Darwin$const;
export const Os$isDarwin = (value) => value instanceof Darwin;

export class FreeBsd extends $CustomType {}
export const Os$FreeBsd$const = new FreeBsd();
export const Os$FreeBsd = () => Os$FreeBsd$const;
export const Os$isFreeBsd = (value) => value instanceof FreeBsd;

export class Linux extends $CustomType {}
export const Os$Linux$const = new Linux();
export const Os$Linux = () => Os$Linux$const;
export const Os$isLinux = (value) => value instanceof Linux;

export class OpenBsd extends $CustomType {}
export const Os$OpenBsd$const = new OpenBsd();
export const Os$OpenBsd = () => Os$OpenBsd$const;
export const Os$isOpenBsd = (value) => value instanceof OpenBsd;

export class SunOs extends $CustomType {}
export const Os$SunOs$const = new SunOs();
export const Os$SunOs = () => Os$SunOs$const;
export const Os$isSunOs = (value) => value instanceof SunOs;

export class Win32 extends $CustomType {}
export const Os$Win32$const = new Win32();
export const Os$Win32 = () => Os$Win32$const;
export const Os$isWin32 = (value) => value instanceof Win32;

export class OtherOs extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Os$OtherOs = ($0) => new OtherOs($0);
export const Os$isOtherOs = (value) => value instanceof OtherOs;
export const Os$OtherOs$0 = (value) => value[0];

export class Arm extends $CustomType {}
export const Arch$Arm$const = new Arm();
export const Arch$Arm = () => Arch$Arm$const;
export const Arch$isArm = (value) => value instanceof Arm;

export class Arm64 extends $CustomType {}
export const Arch$Arm64$const = new Arm64();
export const Arch$Arm64 = () => Arch$Arm64$const;
export const Arch$isArm64 = (value) => value instanceof Arm64;

export class X86 extends $CustomType {}
export const Arch$X86$const = new X86();
export const Arch$X86 = () => Arch$X86$const;
export const Arch$isX86 = (value) => value instanceof X86;

export class X64 extends $CustomType {}
export const Arch$X64$const = new X64();
export const Arch$X64 = () => Arch$X64$const;
export const Arch$isX64 = (value) => value instanceof X64;

export class Loong64 extends $CustomType {}
export const Arch$Loong64$const = new Loong64();
export const Arch$Loong64 = () => Arch$Loong64$const;
export const Arch$isLoong64 = (value) => value instanceof Loong64;

export class Mips extends $CustomType {}
export const Arch$Mips$const = new Mips();
export const Arch$Mips = () => Arch$Mips$const;
export const Arch$isMips = (value) => value instanceof Mips;

export class MipsLittleEndian extends $CustomType {}
export const Arch$MipsLittleEndian$const = new MipsLittleEndian();
export const Arch$MipsLittleEndian = () => Arch$MipsLittleEndian$const;
export const Arch$isMipsLittleEndian = (value) =>
  value instanceof MipsLittleEndian;

export class PPC extends $CustomType {}
export const Arch$PPC$const = new PPC();
export const Arch$PPC = () => Arch$PPC$const;
export const Arch$isPPC = (value) => value instanceof PPC;

export class PPC64 extends $CustomType {}
export const Arch$PPC64$const = new PPC64();
export const Arch$PPC64 = () => Arch$PPC64$const;
export const Arch$isPPC64 = (value) => value instanceof PPC64;

export class RiscV64 extends $CustomType {}
export const Arch$RiscV64$const = new RiscV64();
export const Arch$RiscV64 = () => Arch$RiscV64$const;
export const Arch$isRiscV64 = (value) => value instanceof RiscV64;

export class S390 extends $CustomType {}
export const Arch$S390$const = new S390();
export const Arch$S390 = () => Arch$S390$const;
export const Arch$isS390 = (value) => value instanceof S390;

export class S390X extends $CustomType {}
export const Arch$S390X$const = new S390X();
export const Arch$S390X = () => Arch$S390X$const;
export const Arch$isS390X = (value) => value instanceof S390X;

export class OtherArch extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Arch$OtherArch = ($0) => new OtherArch($0);
export const Arch$isOtherArch = (value) => value instanceof OtherArch;
export const Arch$OtherArch$0 = (value) => value[0];

/**
 * Returns the runtime this application is running on
 * 
 * On the erlang target, it'll always return `Erlang`
 * 
 * On the js target, it'll try to detect the js runtime
 */
export function runtime() {
  let $ = runtime_();
  if ($ === "erlang") {
    return Runtime$Erlang$const;
  } else if ($ === "node") {
    return Runtime$Node$const;
  } else if ($ === "bun") {
    return Runtime$Bun$const;
  } else if ($ === "deno") {
    return Runtime$Deno$const;
  } else if ($ === "browser") {
    return Runtime$Browser$const;
  } else {
    let runtime$1 = $;
    return new OtherRuntime(runtime$1);
  }
}

/**
 * Returns the host operating system this appication is running on
 * 
 * In web browsers, this will always return OtherOs("unknown")
 */
export function os() {
  let $ = os_();
  if ($ === "aix") {
    return Os$Aix$const;
  } else if ($ === "darwin") {
    return Os$Darwin$const;
  } else if ($ === "freebsd") {
    return Os$FreeBsd$const;
  } else if ($ === "linux") {
    return Os$Linux$const;
  } else if ($ === "openbsd") {
    return Os$OpenBsd$const;
  } else if ($ === "sunos") {
    return Os$SunOs$const;
  } else if ($ === "win32") {
    return Os$Win32$const;
  } else if ($.startsWith("win")) {
    return Os$Win32$const;
  } else {
    let os$1 = $;
    return new OtherOs(os$1);
  }
}

/**
 * Returns the CPU architecture of the host system
 * 
 * In web browsers, this will always return OtherArch("unknown")
 * 
 * On erlang for windows, it'll always return either X86 or X64, even under a beam vm compiled for arm.
 * This is because there is no simple way to get the cpu archictecture on windows, and it currently uses 
 * the bitness of the cpu to guess it instead. 
 * 
 * As of 22nd August 2024, there are no prebuilt binaries for windows for arm, so this shouldn't matter
 */
export function arch() {
  let $ = arch_();
  if ($ === "arm") {
    return Arch$Arm$const;
  } else if ($ === "arm64") {
    return Arch$Arm64$const;
  } else if ($ === "aarch64") {
    return Arch$Arm64$const;
  } else if ($ === "x86") {
    return Arch$X86$const;
  } else if ($ === "ia32") {
    return Arch$X86$const;
  } else if ($ === "x64") {
    return Arch$X64$const;
  } else if ($ === "x86_64") {
    return Arch$X64$const;
  } else if ($ === "amd64") {
    return Arch$X64$const;
  } else if ($ === "loong64") {
    return Arch$Loong64$const;
  } else if ($ === "mips") {
    return Arch$Mips$const;
  } else if ($ === "mipsel") {
    return Arch$MipsLittleEndian$const;
  } else if ($ === "ppc") {
    return Arch$PPC$const;
  } else if ($ === "ppc64") {
    return Arch$PPC64$const;
  } else if ($ === "riscv64") {
    return Arch$RiscV64$const;
  } else if ($ === "s390") {
    return Arch$S390$const;
  } else if ($ === "s390x") {
    return Arch$S390X$const;
  } else {
    let arch$1 = $;
    return new OtherArch(arch$1);
  }
}
