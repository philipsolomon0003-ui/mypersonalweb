import { getAuthUser, sendJson } from '../_lib/auth.js';
import { findUserById, listAllUsers } from '../_lib/db.js';

export default async function handler(req, res) {
  const auth = getAuthUser(req);
  if (!auth) return sendJson(res, 401, { error: 'Unauthorized' });

  const me = await findUserById(auth.id);
  if (!me || me.role !== 'admin') {
    return sendJson(res, 403, { error: 'Admin access required' });
  }

  if (req.method === 'GET') {
    const users = await listAllUsers();
    return sendJson(res, 200, { users });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
