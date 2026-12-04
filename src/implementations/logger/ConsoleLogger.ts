import type { Clock } from '@contracts/clock/Clock';
import type { Logger } from '@contracts/logger/Logger';
import { LogLevel } from '@contracts/logger/Logger';

export class ConsoleLogger implements Logger {
    private clock: Clock;

    constructor(clock: Clock) {
        this.clock = clock;
    }

    public log(level: LogLevel, message: string, details?: unknown): void {
        switch (level) {
            case LogLevel.INFO:
                return this.info(message, details);
            case LogLevel.WARNING:
                return this.warn(message, details);
            case LogLevel.ERROR:
                return this.error(message, details);
        }
    }

    public error(message: string, details?: unknown): void {
        const timestampedMessage = `${this.clock.now().toISOString()} [ERROR] ${message}`;
        if (typeof details === 'undefined') {
            console.error(timestampedMessage);
            return;
        }
        console.error('%s', timestampedMessage, details);
    }

    public info(message: string, details?: unknown): void {
        const timestampedMessage = `${this.clock.now().toISOString()} [INFO] ${message}`;
        if (typeof details === 'undefined') {
            console.info(timestampedMessage);
            return;
        }
        console.info('%s', timestampedMessage, details);
    }

    public warn(message: string, details?: unknown): void {
        const timestampedMessage = `${this.clock.now().toISOString()} [WARN] ${message}`;
        if (typeof details === 'undefined') {
            console.warn(timestampedMessage);
            return;
        }
        console.warn('%s', timestampedMessage, details);
    }
}
