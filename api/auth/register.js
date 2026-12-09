import { readBody, sendJson, signToken } from '../_lib/auth.js';
import { createUser, findUserByEmail } from '../_lib/db.js';
import { formatSignupAlert, sendTelegramAlert } from '../_lib/telegram.js';

const ALLOWED_ROLES = new Set(['user', 'reseller', 'app_client', 'academy_student']);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const body = await readBody(req);
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const role = ALLOWED_ROLES.has(body.role) ? body.role : 'user';
  const whatsapp = String(body.whatsapp || '').trim();
  const telegram = String(body.telegram || '').trim();
  const country = String(body.country || '').trim();
  const device = String(body.device || '').trim();

  if (!name || !email || !email.includes('@')) {
    return sendJson(res, 400, { error: 'Please provide a valid name and email address.' });
  }
  if (password.length < 6) {
    return sendJson(res, 400, { error: 'Password must be at least 6 characters long.' });
  }
  if (!whatsapp && !telegram) {
    return sendJson(res, 400, {
      error: 'Please enter at least your WhatsApp or Telegram username so we can contact you.',
    });
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return sendJson(res, 409, { error: 'An account with this email already exists.' });
  }

  const user = await createUser({
    name,
    email,
    password,
    role,
    whatsapp,
    telegram,
    country,
    device,
  });

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  void sendTelegramAlert(formatSignupAlert(user));

  return sendJson(res, 201, { user, token });
}
