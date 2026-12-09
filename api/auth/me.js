import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { findUserById, sanitizeUser, updateUserProfile } from '../_lib/db.js';

const ALLOWED_SELF_ROLES = new Set(['user', 'reseller', 'app_client', 'academy_student']);

export default async function handler(req, res) {
  const auth = getAuthUser(req);
  if (!auth) {
    return sendJson(res, 401, { error: 'Unauthorized' });
  }

  if (req.method === 'GET') {
    const user = await findUserById(auth.id);
    if (!user) return sendJson(res, 404, { error: 'User not found' });
    return sendJson(res, 200, { user: sanitizeUser(user) });
  }

  if (req.method === 'PATCH') {
    const body = await readBody(req);
    const current = await findUserById(auth.id);
    if (!current) return sendJson(res, 404, { error: 'User not found' });

    const nextRole =
      current.role === 'admin'
        ? 'admin'
        : ALLOWED_SELF_ROLES.has(body.role)
          ? body.role
          : current.role;

    const updated = await updateUserProfile(auth.id, {
      name: body.name ?? current.name,
      role: nextRole,
      whatsapp: body.whatsapp ?? current.whatsapp,
      telegram: body.telegram ?? current.telegram,
      country: body.country ?? current.country,
      device: body.device ?? current.device,
    });
    return sendJson(res, 200, { user: updated });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
