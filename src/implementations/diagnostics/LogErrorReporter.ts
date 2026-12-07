import type { ErrorReportContext, ErrorReporter } from '@contracts/diagnostics/ErrorReporter';
import type { Logger } from '@contracts/logger/Logger';
import { ValidationError } from '@errors/ValidationError';

export class LogErrorReporter implements ErrorReporter {
    private readonly logger: Logger;

    constructor(logger: Logger) {
        this.logger = logger;
    }

    report(error: unknown, context?: ErrorReportContext): void {
        const payload = { error, context };

        if (error instanceof ValidationError) {
            this.logger.error(`A validation error has occured: ${error.message}`, payload);
            error.issues.forEach((issue) => {
                this.logger.info(`Validation error at path ${issue.path.join('.')}: ${issue.message}`);
            });
            return;
        }

        if (error instanceof Error) {
            this.logger.error(`${error.name}: ${error.message}`, payload);
            return;
        }

        this.logger.error(`An error was reported`, payload);
    }
}
