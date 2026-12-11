import { Namespace, SubparsersAction } from 'argparse';
import { Command } from './command.js';
import {
  AttrCorrelationId,
  AttrCryptoBenchmarkResultsSize,
  AttrRpcMethod,
} from '../otel/attributes.js';

export function addBenchmarkParser(sub_parsers: SubparsersAction) {
  sub_parsers.add_parser('benchmark', {
    help: 'request server-side benchmark',
  });
}

export class BenchmarkCommand extends Command {
  readonly methodName = 'Benchmark';

  constructor(readonly parsed_args: Namespace) {
    super(parsed_args);
  }

  getPayload() {
    return {};
  }

  override getRequestAttributes() {
    return {
      [AttrRpcMethod]: this.methodName,
    };
  }
  override getResponseAttributes(response) {
    return {
      [AttrCorrelationId]: response.metadata?.traceContext?.correlationId,
      [AttrCryptoBenchmarkResultsSize]: response.benchmarkResults.length,
    };
  }
}
