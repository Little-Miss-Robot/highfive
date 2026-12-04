import type { Logger, LogLevel } from '@contracts/logger/Logger';

export class NothingLogger implements Logger {
    error(_message: string, _details?: unknown): void {}

    info(_message: string, _details?: unknown): void {}

    log(_level: LogLevel, _message: string, _details?: unknown): void {}

    warn(_message: string, _details?: unknown): void {}
}
