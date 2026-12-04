import { NothingLogger } from '../../src';
import { LogErrorReporter } from '../../src/implementations/diagnostics/LogErrorReporter';
import { testErrorReporterContract } from '../../src/testsuite';

testErrorReporterContract(
    'LogErrorReporter',
    () => new LogErrorReporter(new NothingLogger()),
);
