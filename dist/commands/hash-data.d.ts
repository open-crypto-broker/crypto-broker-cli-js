import { HashDataPayload, HashDataResponse } from '@open-crypto-broker/cryptobroker-client';
import { Namespace, SubparsersAction } from 'argparse';
import { AttrCryptoHashAlgorithm, AttrCryptoHashOutputSize } from '../otel/attributes.js';
import { Command } from './command.js';
export declare function addHashDataParser(sub_parsers: SubparsersAction): import("argparse").ArgumentParser;
export declare class HashDataCommand extends Command<HashDataPayload, HashDataResponse> {
    readonly parsed_args: Namespace;
    readonly methodName = "HashData";
    private readonly data;
    private readonly format;
    private readonly outputBytes;
    constructor(parsed_args: Namespace);
    getPayload(): HashDataPayload;
    getRequestAttributes(): {
        [x: string]: string | number | undefined;
    };
    getResponseAttributes(response: HashDataResponse): {
        [AttrCryptoHashAlgorithm]: string | undefined;
        [AttrCryptoHashOutputSize]: number;
    };
}
