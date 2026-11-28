//# sourceMappingURL=logging.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Emergency extends $CustomType {}
export const LogLevel$Emergency$const = new Emergency();
export const LogLevel$Emergency = () => LogLevel$Emergency$const;
export const LogLevel$isEmergency = (value) => value instanceof Emergency;

export class Alert extends $CustomType {}
export const LogLevel$Alert$const = new Alert();
export const LogLevel$Alert = () => LogLevel$Alert$const;
export const LogLevel$isAlert = (value) => value instanceof Alert;

export class Critical extends $CustomType {}
export const LogLevel$Critical$const = new Critical();
export const LogLevel$Critical = () => LogLevel$Critical$const;
export const LogLevel$isCritical = (value) => value instanceof Critical;

export class Error extends $CustomType {}
export const LogLevel$Error$const = new Error();
export const LogLevel$Error = () => LogLevel$Error$const;
export const LogLevel$isError = (value) => value instanceof Error;

export class Warning extends $CustomType {}
export const LogLevel$Warning$const = new Warning();
export const LogLevel$Warning = () => LogLevel$Warning$const;
export const LogLevel$isWarning = (value) => value instanceof Warning;

export class Notice extends $CustomType {}
export const LogLevel$Notice$const = new Notice();
export const LogLevel$Notice = () => LogLevel$Notice$const;
export const LogLevel$isNotice = (value) => value instanceof Notice;

export class Info extends $CustomType {}
export const LogLevel$Info$const = new Info();
export const LogLevel$Info = () => LogLevel$Info$const;
export const LogLevel$isInfo = (value) => value instanceof Info;

export class Debug extends $CustomType {}
export const LogLevel$Debug$const = new Debug();
export const LogLevel$Debug = () => LogLevel$Debug$const;
export const LogLevel$isDebug = (value) => value instanceof Debug;

class Level extends $CustomType {}
const Key$Level$const = new Level();
