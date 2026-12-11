import { AttrCryptoProfile, AttrRpcMethod } from '../otel/attributes.js';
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
export class Command {
    profile;
    constructor(parsed_args) {
        this.profile = parsed_args.profile;
    }
    // Getter for attributes from the request
    getRequestAttributes() {
        return {
            [AttrRpcMethod]: this.methodName,
            [AttrCryptoProfile]: this.profile,
        };
    }
    // Getter for attributes from the server response
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getResponseAttributes(response) {
        return {};
    }
}
//# sourceMappingURL=command.js.map