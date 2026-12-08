import { Namespace } from 'argparse';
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
export declare abstract class Command<TPayload = unknown, TResponse = unknown> {
    abstract readonly methodName: string;
    readonly profile: string;
    protected constructor(parsed_args: Namespace);
    abstract getPayload(): TPayload;
    getRequestAttributes(): Attributes;
    getResponseAttributes(response: TResponse): Attributes;
}
