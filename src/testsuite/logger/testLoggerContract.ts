import type { Logger } from '@contracts/logger/Logger';
import { LogLevel } from '@contracts/logger/Logger';
import { describe, expect, it } from 'vitest';

const levels = [
    { level: LogLevel.ERROR, method: 'error' },
    { level: LogLevel.WARNING, method: 'warn' },
    { level: LogLevel.INFO, method: 'info' },
] as const;

class Order {
    id = '42';
}

const circular: { self?: unknown } = {};
circular.self = circular;

const detailCases: Array<{ label: string, value: unknown }> = [
    { label: 'undefined', value: undefined },
    { label: 'null', value: null },
    { label: 'false', value: false },
    { label: 'zero', value: 0 },
    { label: 'empty string', value: '' },
    { label: 'bigint', value: 42n },
    { label: 'symbol', value: Symbol('order') },
    { label: 'function', value: () => 'order' },
    { label: 'class instance', value: new Order() },
    { label: 'error', value: new Error('Order unavailable') },
    { label: 'circular object', value: circular },
];

export function testLoggerContract(
    name: string,
    createLogger: () => Logger,
): void {
    describe(`${name}: Logger contract`, () => {
        describe.each(levels)('$method', ({ level, method }) => {
            it('returns undefined immediately when details are omitted', () => {
                const logger = createLogger();

                expect(logger[method]('Order loaded')).toBeUndefined();
                expect(logger.log(level, 'Order loaded')).toBeUndefined();
            });

            it.each(detailCases)('accepts $label as details', ({ value }) => {
                const logger = createLogger();

                expect(logger[method]('Order loaded', value)).toBeUndefined();
                expect(logger.log(level, 'Order loaded', value)).toBeUndefined();
            });
        });
    });
}
