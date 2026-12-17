import { Namespace, SubparsersAction } from 'argparse';
import { Command } from './command.js';
import {
  SignatureFormat,
  VerifyDataPayload,
} from '@open-crypto-broker/cryptobroker-client';
import { enumKeysToStringArray } from '../utils/conversions.js';
import fs from 'fs';

export function addVerifyDataParser(sub_parsers: SubparsersAction) {
  const verifyData_parser = sub_parsers.add_parser('verify-data', {
    help: 'Verifies signed data',
  });
  verifyData_parser.add_argument('--profile', {
    help: 'Profile Selection',
    default: 'Default',
  });
  const verifyData_key_group = verifyData_parser.add_mutually_exclusive_group({
    required: true,
  });
  verifyData_key_group.add_argument('--keyId', {
    help: 'Specifies which key from the KMS was used for signing',
  });
  verifyData_key_group.add_argument('--keyFile', {
    help: 'Specifies the file path to the PEM-encoded key to validate the signature',
  });
  verifyData_parser.add_argument('--signature-format', {
    default: 'RAW',
    choices: enumKeysToStringArray(SignatureFormat, 'SIGNATURE_FORMAT_'),
    type: (str: string) => str.toUpperCase(),
    help: 'Specifies which format was used for the signing operation',
  });
  verifyData_parser.add_argument('input', {
    help: 'Specifies the input that was signed [Only string-based for this CLI.]',
  });
  verifyData_parser.add_argument('signature', {
    type: (str: string) => Buffer.from(str, 'hex'),
    help: 'Specifies the signature to be verified (hex-based)',
  });
  return verifyData_parser;
}

export class VerifyDataCommand extends Command<VerifyDataPayload> {
  readonly methodName = 'VerifyData';
  private readonly keyId: string | undefined;
  private readonly keyRaw: Uint8Array | undefined;
  private readonly input: string;
  private readonly signature: Uint8Array;
  private readonly format: string;

  constructor(readonly parsed_args: Namespace) {
    super(parsed_args);
    this.keyId = parsed_args.keyId;
    this.input = parsed_args.input;
    this.signature = parsed_args.signature;
    this.format = `SIGNATURE_FORMAT_${parsed_args.signature_format}`;

    // get file contents
    this.keyRaw = parsed_args.keyFile && fs.readFileSync(parsed_args.keyFile);
  }

  getPayload(): VerifyDataPayload {
    return {
      profile: this.profile,
      keySource: {
        single: {
          ...(this.keyId !== undefined && { keyId: this.keyId }),
          ...(this.keyRaw !== undefined && { rawKey: this.keyRaw }),
        },
      },
      input: Buffer.from(this.input),
      signature: Buffer.from(this.signature),
      signatureFormat:
        SignatureFormat[this.format] ?? SignatureFormat.SIGNATURE_FORMAT_RAW,
    };
  }
}
