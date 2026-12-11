import { Namespace, SubparsersAction } from 'argparse';
import { SignCertificatePayload, SignCertificateResponse } from '@open-crypto-broker/cryptobroker-client';
import { AttrCryptoSignCertificateSize } from '../otel/attributes.js';
import { Command } from './command.js';
export declare function addSignCertificateParser(sub_parsers: SubparsersAction): import("argparse").ArgumentParser;
export declare class SignCertificateCommand extends Command<SignCertificatePayload, SignCertificateResponse> {
    readonly parsed_args: Namespace;
    readonly methodName = "SignCertificate";
    private readonly csr;
    private readonly caCert;
    private readonly encoding;
    private readonly keyId;
    private readonly keyRaw;
    private readonly subject;
    constructor(parsed_args: Namespace);
    getPayload(): SignCertificatePayload;
    getRequestAttributes(): {
        [x: string]: string | number | undefined;
    };
    getResponseAttributes(response: SignCertificateResponse): {
        [AttrCryptoSignCertificateSize]: number;
    };
}
