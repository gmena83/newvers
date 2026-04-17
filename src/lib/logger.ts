type LogLevel = "info" | "warn" | "error" | "debug";

const formatPrefix = (level: LogLevel): string => {
  const timestamp = new Date().toISOString();
  return `[${level.toUpperCase()}] ${timestamp}:`;
};

export const logger = {
  info: (message: any, ...args: any[]) => {
    console.log(formatPrefix("info"), message, ...args);
  },
  warn: (message: any, ...args: any[]) => {
    console.warn(formatPrefix("warn"), message, ...args);
  },
  error: (message: any, ...args: any[]) => {
    console.error(formatPrefix("error"), message, ...args);
  },
  debug: (message: any, ...args: any[]) => {
    console.debug(formatPrefix("debug"), message, ...args);
  },
};

export default logger;
