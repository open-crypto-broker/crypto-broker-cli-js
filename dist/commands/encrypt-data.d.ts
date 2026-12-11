import { Namespace, SubparsersAction } from 'argparse';
import { Command } from './command.js';
import { EncryptDataPayload } from '@open-crypto-broker/cryptobroker-client';
export declare function addEncryptDataParser(sub_parsers: SubparsersAction): import("argparse").ArgumentParser;
export declare class EncryptDataCommand extends Command<EncryptDataPayload> {
    readonly parsed_args: Namespace;
    readonly methodName = "EncryptData";
    private readonly keyId;
    private readonly keyRaw;
    private readonly plaintext;
    private readonly nonce;
    private readonly aad;
    constructor(parsed_args: Namespace);
    getPayload(): EncryptDataPayload;
}
