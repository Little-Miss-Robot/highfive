import { FakeUserValidator } from '@fakes/validation/FakeUserValidator';
import { createFacades } from '@helpers/createFacades';
import { clockProvider } from '@implementations/clock/provider';
import { DefaultContainer } from '@implementations/container/DefaultContainer';
import { diagnosticsProvider } from '@implementations/diagnostics/provider';
import { loggerProvider } from '@implementations/logger/provider';

// Container & dependencies
const container = new DefaultContainer()
    .register(clockProvider)
    .register(loggerProvider)
    .register(diagnosticsProvider)
;

const { errorReporter } = createFacades(container);

try {
    new FakeUserValidator().validate({
        bla: true,
    });
}
catch (error) {
    errorReporter().report(error, {
        tags: { source: 'demo' },
        extra: { validating: 'user' },
    });
}
