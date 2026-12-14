import { Namespace } from 'argparse';
import { AttrCryptoProfile, AttrRpcMethod } from '../otel/attributes.js';

export type Attributes = Record<string, string | number | undefined>;

/**
 * Minimal blueprint for a CLI command.
 *
 * Subclasses must define `methodName` and `getPayload()`. The attribute
 * hooks provide defaults and can be extended when a command needs to record
 * additional tracing data.
 *
 * NOTE: subclasses must not redeclare `profile`, otherwise the class field
 * would overwrite the value assigned by this constructor.
 */
export abstract class Command<TPayload = unknown, TResponse = unknown> {
  abstract readonly methodName: string;
  readonly profile: string;

  protected constructor(parsed_args: Namespace) {
    this.profile = parsed_args.profile;
  }

  abstract getPayload(): TPayload;

  // Getter for attributes from the request
  getRequestAttributes(): Attributes {
    return {
      [AttrRpcMethod]: this.methodName,
      [AttrCryptoProfile]: this.profile,
    };
  }

  // Getter for attributes from the server response
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getResponseAttributes(response: TResponse): Attributes {
    return {};
  }
}
