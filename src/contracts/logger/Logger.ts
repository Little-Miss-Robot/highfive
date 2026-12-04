export enum LogLevel {
    ERROR,
    WARNING,
    INFO,
}

export interface Logger {
    error: (message: string, details?: unknown) => void
    warn: (message: string, details?: unknown) => void
    info: (message: string, details?: unknown) => void
    log: (level: LogLevel, message: string, details?: unknown) => void
}
