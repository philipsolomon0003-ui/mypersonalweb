import { readBody, sendJson, signToken, verifyPassword } from '../_lib/auth.js';
import { findUserByEmail, sanitizeUser } from '../_lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const body = await readBody(req);
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  if (!email || !password) {
    return sendJson(res, 400, { error: 'Email and password are required.' });
  }

  const userRecord = await findUserByEmail(email);
  if (!userRecord || !verifyPassword(password, userRecord.password_hash)) {
    return sendJson(res, 401, { error: 'Invalid email or password.' });
  }

  const user = sanitizeUser(userRecord);
  const token = signToken({ id: user.id, email: user.email, role: user.role });

  return sendJson(res, 200, { user, token });
}
