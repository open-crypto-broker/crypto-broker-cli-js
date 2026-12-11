import { Namespace, SubparsersAction } from 'argparse';
import { Command } from './command.js';
import { DecryptDataPayload } from '@open-crypto-broker/cryptobroker-client';

export function addDecryptDataParser(sub_parsers: SubparsersAction) {
  const decryptData_parser = sub_parsers.add_parser('decrypt-data', {
    help: 'Decrypts data',
  });
  decryptData_parser.add_argument('--profile', {
    help: 'Profile Selection',
    default: 'Default',
  });
  const decryptData_key_group = decryptData_parser.add_mutually_exclusive_group(
    { required: true },
  );
  decryptData_key_group.add_argument('--keyId', {
    type: parseInt,
    help: 'Specifies which key from the KMS is used for decryption',
  });
  decryptData_key_group.add_argument('--keyRaw', {
    type: (arg: string) => Buffer.from(arg, 'hex'),
    help: 'Specifies the raw key bytes to be used for decryption (hex-based)',
  });
  decryptData_parser.add_argument('--nonce', {
    required: true,
    type: (arg: string) => Buffer.from(arg, 'hex'),
    help: 'Specifies the nonce bytes to be used for decryption (hex-based)',
  });
  decryptData_parser.add_argument('--aad', {
    type: (arg: string) => Buffer.from(arg, 'hex'),
    help: 'Specifies additional authenticated data for decryption (hex-based)',
  });
  decryptData_parser.add_argument('--tag', {
    type: (arg: string) => Buffer.from(arg, 'hex'),
    help: 'Specifies authentication tag for decryption (hex-based)',
  });
  decryptData_parser.add_argument('ciphertext', {
    type: (arg: string) => Buffer.from(arg, 'hex'),
    help: 'Specifies the ciphertext to be decrypted (hex-based)',
  });
  return decryptData_parser;
}

export class DecryptDataCommand extends Command<DecryptDataPayload> {
  readonly methodName = 'DecryptData';
  private readonly keyId: string | undefined;
  private readonly keyRaw: Uint8Array | undefined;
  private readonly ciphertext: string;
  private readonly nonce: Uint8Array;
  private readonly aad: Uint8Array | undefined;
  private readonly tag: Uint8Array | undefined;

  constructor(readonly parsed_args: Namespace) {
    super(parsed_args);
    this.keyId = parsed_args.keyId;
    this.keyRaw = parsed_args.keyRaw;
    this.ciphertext = parsed_args.ciphertext;
    this.nonce = parsed_args.nonce;
    this.aad = parsed_args.aad;
    this.tag = parsed_args.tag;
  }

  getPayload(): DecryptDataPayload {
    return {
      profile: this.profile,
      keySource: {
        ...(this.keyId !== undefined && { keyId: this.keyId }),
        ...(this.keyRaw !== undefined && { rawKey: this.keyRaw }),
      },
      ciphertext: Buffer.from(this.ciphertext),
      decryptMetadata: {
        nonce: this.nonce,
        ...(this.aad !== undefined && { aad: this.aad }),
        ...(this.tag !== undefined && { tag: this.tag }),
      },
    };
  }
}
