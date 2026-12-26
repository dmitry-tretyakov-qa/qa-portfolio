import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createBot } from './bot.mjs';

const msg = (text, id = 1) => ({ message: { text, chat: { id, type: 'private' } } });
const idle = 'Для ввода кода отправьте /promo';

test('retry after typo, then reset', () => {
  const bot = createBot();
  assert.equal(bot(msg('/promo')).text, 'Введите промокод');
  assert.equal(bot(msg('sale21')).text, 'Проверьте код и попробуйте ещё раз');
  assert.deepEqual(bot(msg('sale20')), { chat_id: 1, text: 'К оплате 800 ₽' });
  assert.equal(bot(msg('sale20')).text, idle);
});

test('cancel clears pending state', () => {
  const bot = createBot();
  bot(msg('/promo'));
  bot(msg('/cancel'));
  assert.equal(bot(msg('SALE20')).text, idle);
});

test('parallel chats are isolated', () => {
  const bot = createBot();
  bot(msg('/promo', 7));
  assert.equal(bot(msg('SALE20', 8)).text, idle);
  assert.deepEqual(bot(msg('SALE20', 7)), { chat_id: 7, text: 'К оплате 800 ₽' });
});

test('ignore callbacks, photos and group messages', () => {
  const bot = createBot();
  assert.equal(bot({ callback_query: {} }), undefined);
  assert.equal(bot(msg(undefined)), undefined);
  assert.equal(bot({ message: { chat: { type: 'group' }, text: '/promo' } }), undefined);
});
