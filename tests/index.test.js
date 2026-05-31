import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getGasPrice, CHAINS } from '../src/index.js';

test('CHAINS has expected entries', () => {
  assert.ok(CHAINS.ethereum);
  assert.ok(CHAINS.polygon);
  assert.ok(CHAINS.arbitrum);
  assert.ok(CHAINS.optimism);
});

test('getGasPrice returns valid structure', async () => {
  const price = await getGasPrice('ethereum');
  assert.ok(typeof price.standard === 'number');
  assert.ok(typeof price.fast === 'number');
  assert.ok(price.fast > price.standard);
});

test('getGasPrice throws on unknown chain', async () => {
  await assert.rejects(
    () => getGasPrice('unknown'),
    /Unknown chain/
  );
});
