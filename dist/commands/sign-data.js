import { Command } from './command.js';
import { SignatureFormat, } from '@open-crypto-broker/cryptobroker-client';
import { enumKeysToStringArray } from '../utils/conversions.js';
import fs from 'fs';
export function addSignDataParser(sub_parsers) {
    const signData_parser = sub_parsers.add_parser('sign-data', {
        help: 'Signs data',
    });
    signData_parser.add_argument('--profile', {
        help: 'Profile Selection',
        default: 'Default',
    });
    const signData_key_group = signData_parser.add_mutually_exclusive_group({
        required: true,
    });
    signData_key_group.add_argument('--keyId', {
        help: 'Specifies which key from the KMS is used for signing',
    });
    signData_key_group.add_argument('--keyFile', {
        help: 'Specifies the file path to the PEM-encoded key to be used for signing',
    });
    signData_parser.add_argument('--signature-format', {
        default: 'RAW',
        choices: enumKeysToStringArray(SignatureFormat, 'SIGNATURE_FORMAT_'),
        type: (str) => str.toUpperCase(),
        help: 'Specifies which format should be used for the signing operation',
    });
    signData_parser.add_argument('input', {
        help: 'Specifies the input to be signed [Only string-based for this CLI.]',
    });
    return signData_parser;
}
export class SignDataCommand extends Command {
    parsed_args;
    methodName = 'SignData';
    keyId;
    keyRaw;
    input;
    format;
    constructor(parsed_args) {
        super(parsed_args);
        this.parsed_args = parsed_args;
        this.keyId = parsed_args.keyId;
        this.input = parsed_args.input;
        this.format = `SIGNATURE_FORMAT_${parsed_args.signature_format}`;
        // get file contents
        this.keyRaw = parsed_args.keyFile && fs.readFileSync(parsed_args.keyFile);
    }
    getPayload() {
        return {
            profile: this.profile,
            keySource: {
                single: {
                    ...(this.keyId !== undefined && { keyId: this.keyId }),
                    ...(this.keyRaw !== undefined && { rawKey: this.keyRaw }),
                },
            },
            input: Buffer.from(this.input),
            signatureFormat: SignatureFormat[this.format] ?? SignatureFormat.SIGNATURE_FORMAT_RAW,
        };
    }
}
//# sourceMappingURL=sign-data.js.map