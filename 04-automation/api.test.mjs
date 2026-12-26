import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkout } from './checkout.mjs';

const url = 'https://shop.example/quote';

async function check(body, status, expected) {
  const response = await checkout(new Request(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  }));
  assert.equal(response.status, status);
  assert.match(response.headers.get('content-type'), /^application\/json/);
  assert.deepEqual(await response.json(), expected);
}

for (const [promo, subtotal, discount, total] of [
  ['sale20', 100000, 20000, 80000],
  ['SALE20', 100000, 20000, 80000],
  [' Sale20 ', 100000, 20000, 80000],
  ['SALE20', 1, 0, 1],
  ['SALE20', 102, 20, 82],
  ['SALE20', 103, 21, 82],
  ['SALE20', 100000000, 20000000, 80000000]
]) {
  test('BUG-01 | ' + promo + ' | ' + subtotal, () =>
    check({ subtotal, promo }, 200, { subtotal, discount, total }));
}

for (const subtotal of [0, -1, 1.5, '100', null, 100000001]) {
  test('invalid amount ' + JSON.stringify(subtotal), () =>
    check({ subtotal, promo: 'SALE20' }, 422, { error: 'INVALID_AMOUNT' }));
}
for (const promo of ['', '   ', null, 20, 'A'.repeat(25)]) {
  test('invalid code ' + JSON.stringify(promo), () =>
    check({ subtotal: 100, promo }, 422, { error: 'INVALID_FORMAT' }));
}
test('unknown code', () => check({ subtotal: 100, promo: 'SALE21' },
  400, { error: 'UNKNOWN_PROMO' }));
test('broken JSON', () => check('{', 400, { error: 'INVALID_JSON' }));

test('reject GET', async () => {
  assert.equal((await checkout(new Request(url))).status, 405);
});
test('reject unknown route', async () => {
  assert.equal((await checkout(new Request(url + '/other'))).status, 404);
});
