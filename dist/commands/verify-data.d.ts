import { Namespace, SubparsersAction } from 'argparse';
import { Command } from './command.js';
import { VerifyDataPayload } from '@open-crypto-broker/cryptobroker-client';
export declare function addVerifyDataParser(sub_parsers: SubparsersAction): import("argparse").ArgumentParser;
export declare class VerifyDataCommand extends Command<VerifyDataPayload> {
    readonly parsed_args: Namespace;
    readonly methodName = "VerifyData";
    private readonly keyId;
    private readonly keyRaw;
    private readonly input;
    private readonly signature;
    private readonly format;
    constructor(parsed_args: Namespace);
    getPayload(): VerifyDataPayload;
}
