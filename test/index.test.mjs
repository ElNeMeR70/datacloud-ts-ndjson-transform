import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-ndjson-transform', async () => {
  const r = mod.splitNdjsonBuffer('{"a":', '1}\n{"b":2}'); assert.equal(r.objects[0].a, 1); assert.equal(r.carry, '{"b":2}');
});
