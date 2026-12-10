import { sendJson } from '../_lib/auth.js';

export default async function handler(req, res) {
  return sendJson(res, 200, {
    ok: true,
    service: 'Famous Media Technologies API',
    storage: process.env.DATABASE_URL ? 'postgresql' : 'local-json',
    telegramAlerts: Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
  });
}
