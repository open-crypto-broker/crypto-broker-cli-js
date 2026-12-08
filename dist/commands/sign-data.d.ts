import { Namespace, SubparsersAction } from 'argparse';
import { Command } from './command.js';
import { SignDataPayload } from '@open-crypto-broker/cryptobroker-client';
export declare function addSignDataParser(sub_parsers: SubparsersAction): import("argparse").ArgumentParser;
export declare class SignDataCommand extends Command<SignDataPayload> {
    readonly parsed_args: Namespace;
    readonly methodName = "SignData";
    private readonly keyId;
    private readonly keyRaw;
    private readonly input;
    private readonly format;
    constructor(parsed_args: Namespace);
    getPayload(): SignDataPayload;
}
