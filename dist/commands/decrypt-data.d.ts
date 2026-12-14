import { Namespace, SubparsersAction } from 'argparse';
import { Command } from './command.js';
import { DecryptDataPayload } from '@open-crypto-broker/cryptobroker-client';
export declare function addDecryptDataParser(sub_parsers: SubparsersAction): import("argparse").ArgumentParser;
export declare class DecryptDataCommand extends Command<DecryptDataPayload> {
    readonly parsed_args: Namespace;
    readonly methodName = "DecryptData";
    private readonly keyId;
    private readonly keyRaw;
    private readonly ciphertext;
    private readonly nonce;
    private readonly aad;
    private readonly tag;
    constructor(parsed_args: Namespace);
    getPayload(): DecryptDataPayload;
}
