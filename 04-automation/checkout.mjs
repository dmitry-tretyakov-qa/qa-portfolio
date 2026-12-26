// Demo contract. All amounts are integer kopecks.
export function quote(input) {
  const { subtotal, promo } = input ?? {};
  if (!Number.isInteger(subtotal) || subtotal < 1 || subtotal > 100_000_000)
    return [422, { error: 'INVALID_AMOUNT' }];
  if (typeof promo !== 'string' || !/^[a-zA-Z0-9]{1,24}$/.test(promo.trim()))
    return [422, { error: 'INVALID_FORMAT' }];
  if (promo.trim().toUpperCase() !== 'SALE20')
    return [400, { error: 'UNKNOWN_PROMO' }];
  const discount = Math.round(subtotal / 5);
  return [200, { subtotal, discount, total: subtotal - discount }];
}

// Fetch API handler, tested in-process.
export async function checkout(request) {
  const reply = (status, body) => Response.json(body, { status });
  if (new URL(request.url).pathname !== '/quote')
    return reply(404, { error: 'NOT_FOUND' });
  if (request.method !== 'POST') return reply(405, { error: 'METHOD' });
  let data;
  try {
    data = await request.json();
  } catch {
    return reply(400, { error: 'INVALID_JSON' });
  }
  return reply(...quote(data));
}
