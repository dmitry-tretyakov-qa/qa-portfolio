import { quote } from './checkout.mjs';

// Offline Telegram Update → sendMessage payload. Fixed demo cart, private chats only.
export function createBot() {
  const pending = new Set();
  return ({ message } = {}) => {
    if (message?.chat?.type !== 'private' || typeof message.text !== 'string') return;
    const { id } = message.chat;
    const send = text => ({ chat_id: id, text });
    const command = message.text.trim();
    if (command === '/promo') {
      pending.add(id);
      return send('Введите промокод');
    }
    if (command === '/cancel') {
      pending.delete(id);
      return send('Ввод отменён');
    }
    if (!pending.has(id)) return send('Для ввода кода отправьте /promo');
    const [status, body] = quote({ subtotal: 100000, promo: command });
    if (status !== 200) return send('Проверьте код и попробуйте ещё раз');
    pending.delete(id);
    return send('К оплате ' + body.total / 100 + ' ₽');
  };
}
