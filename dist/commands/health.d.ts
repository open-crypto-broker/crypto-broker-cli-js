import { Command } from './command.js';
import { Namespace, SubparsersAction } from 'argparse';
import { AttrRpcMethod } from '../otel/attributes.js';
export declare function addHealthDataParser(sub_parsers: SubparsersAction): void;
export declare class HealthDataCommand extends Command {
    readonly parsed_args: Namespace;
    readonly methodName = "HealthData";
    constructor(parsed_args: Namespace);
    getPayload(): {};
    getRequestAttributes(): {
        [AttrRpcMethod]: string;
    };
}
