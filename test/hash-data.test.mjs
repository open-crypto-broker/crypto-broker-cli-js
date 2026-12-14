import assert from 'node:assert/strict';
import test from 'node:test';

import { ArgumentParser } from 'argparse';

import {
  addHashDataParser,
  HashDataCommand,
} from '../dist/commands/hash-data.js';

function payload(...args) {
  const parser = addHashDataParser(new ArgumentParser().add_subparsers());
  parser.exit_on_error = false;
  return new HashDataCommand(parser.parse_args(['data', ...args])).getPayload();
}

test('hash-data leaves the size unset unless requested', () => {
  assert.equal(payload().outputBytes, undefined);
  assert.equal(payload('--output-bytes', '048').outputBytes, 48);
  assert.equal(payload('--output-bytes', '0').outputBytes, 0);
  assert.equal(payload('--output-bytes', '4294967295').outputBytes, 0xffffffff);
});

test('hash-data rejects invalid unsigned decimal sizes', () => {
  for (const size of ['', '-1', '1.5', '12abc', '1e2', '4294967296']) {
    assert.throws(() => payload('--output-bytes=' + size), /unsigned 32-bit/);
  }
});
