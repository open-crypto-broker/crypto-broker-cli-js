import {
  HashDataOutputFormat,
  HashDataPayload,
  HashDataResponse,
} from '@open-crypto-broker/cryptobroker-client';
import { ArgumentTypeError, Namespace, SubparsersAction } from 'argparse';
import { enumKeysToStringArray } from '../utils/conversions.js';
import {
  AttrCryptoHashAlgorithm,
  AttrCryptoHashOutputSize,
  AttrCryptoInputSize,
} from '../otel/attributes.js';
import { Command } from './command.js';

export function addHashDataParser(sub_parsers: SubparsersAction) {
  const hashData_parser = sub_parsers.add_parser('hash-data', {
    help: 'Creates a hash',
  });
  hashData_parser.add_argument('--profile', {
    help: 'Profile Selection',
    default: 'Default',
  });
  hashData_parser.add_argument('--output-format', {
    default: 'HEX',
    choices: enumKeysToStringArray(HashDataOutputFormat, 'HASH_OUTPUT_FORMAT_'),
    type: (str: string) => str.toUpperCase(),
    help: 'Specifies which encoding should be used for the hashing operation',
  });
  hashData_parser.add_argument('--output-bytes', {
    help: 'SHAKE digest length in bytes (defaults to the profile minimum)',
    type: (value: string) => {
      const size = Number(value);
      if (!/^[0-9]+$/.test(value) || size > 0xffffffff) {
        throw new ArgumentTypeError(
          'expected an unsigned 32-bit decimal integer',
        );
      }
      return size;
    },
  });
  hashData_parser.add_argument('data');
  return hashData_parser;
}

export class HashDataCommand extends Command<
  HashDataPayload,
  HashDataResponse
> {
  readonly methodName = 'HashData';
  private readonly data: string;
  private readonly format: string;
  private readonly outputBytes: number | undefined;

  constructor(readonly parsed_args: Namespace) {
    super(parsed_args);
    this.data = parsed_args.data;
    this.format = parsed_args.output_format;
    this.outputBytes = parsed_args.output_bytes;
  }

  getPayload(): HashDataPayload {
    return {
      profile: this.profile,
      input: Buffer.from(this.data),
      outputBytes: this.outputBytes,
      outputFormat:
        HashDataOutputFormat[this.format] ??
        HashDataOutputFormat.HASH_OUTPUT_FORMAT_HEX,
    };
  }

  override getRequestAttributes() {
    return {
      ...super.getRequestAttributes(),
      [AttrCryptoInputSize]: this.data.length,
    };
  }
  override getResponseAttributes(response: HashDataResponse) {
    return {
      [AttrCryptoHashAlgorithm]: response.descriptor?.algorithm,
      [AttrCryptoHashOutputSize]:
        response.hashValueHex?.length ?? response.hashValueRaw?.length ?? 0,
    };
  }
}
