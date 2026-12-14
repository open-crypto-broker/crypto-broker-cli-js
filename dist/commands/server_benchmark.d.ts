import { Namespace, SubparsersAction } from 'argparse';
import { Command } from './command.js';
import { AttrCorrelationId, AttrCryptoBenchmarkResultsSize, AttrRpcMethod } from '../otel/attributes.js';
export declare function addBenchmarkParser(sub_parsers: SubparsersAction): void;
export declare class BenchmarkCommand extends Command {
    readonly parsed_args: Namespace;
    readonly methodName = "Benchmark";
    constructor(parsed_args: Namespace);
    getPayload(): {};
    getRequestAttributes(): {
        [AttrRpcMethod]: string;
    };
    getResponseAttributes(response: any): {
        [AttrCorrelationId]: any;
        [AttrCryptoBenchmarkResultsSize]: any;
    };
}
