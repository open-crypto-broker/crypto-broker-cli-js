import { Command } from './command.js';
import { AttrRpcMethod } from '../otel/attributes.js';
/*enum ServingStatus {
  UNKNOWN = 0,
  SERVING = 1,
  NOT_SERVING = 2,
  /!** SERVICE_UNKNOWN - Used only by the Watch method. *!/
  SERVICE_UNKNOWN = 3,
  UNRECOGNIZED = -1,
}*/
export function addHealthDataParser(sub_parsers) {
    sub_parsers.add_parser('health', {
        help: 'request server health status',
    });
}
export class HealthDataCommand extends Command {
    parsed_args;
    methodName = 'HealthData';
    constructor(parsed_args) {
        super(parsed_args);
        this.parsed_args = parsed_args;
    }
    getPayload() {
        return {};
    }
    getRequestAttributes() {
        return {
            [AttrRpcMethod]: this.methodName,
        };
    }
}
//# sourceMappingURL=health.js.map