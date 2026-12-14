import { Command } from './command.js';
import { AttrCorrelationId, AttrCryptoBenchmarkResultsSize, AttrRpcMethod, } from '../otel/attributes.js';
export function addBenchmarkParser(sub_parsers) {
    sub_parsers.add_parser('benchmark', {
        help: 'request server-side benchmark',
    });
}
export class BenchmarkCommand extends Command {
    parsed_args;
    methodName = 'Benchmark';
    constructor(parsed_args) {
        super(parsed_args);
        this.parsed_args = parsed_args;
    }
    getPayload() {
        return {};
    }
    getRequestAttributes() {
        return {
            [AttrRpcMethod]: this.methodName,
        };
    }
    getResponseAttributes(response) {
        return {
            [AttrCorrelationId]: response.metadata?.traceContext?.correlationId,
            [AttrCryptoBenchmarkResultsSize]: response.benchmarkResults.length,
        };
    }
}
//# sourceMappingURL=server_benchmark.js.map