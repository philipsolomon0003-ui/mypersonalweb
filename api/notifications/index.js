import { getAuthUser, sendJson } from '../_lib/auth.js';
import { listNotificationsForUser, markAllNotificationsRead } from '../_lib/db.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;
  if (!authId) return sendJson(res, 401, { error: 'Unauthorized' });

  if (req.method === 'GET') {
    const notifications = await listNotificationsForUser(authId);
    return sendJson(res, 200, { notifications });
  }

  if (req.method === 'PATCH') {
    await markAllNotificationsRead(authId);
    const notifications = await listNotificationsForUser(authId);
    return sendJson(res, 200, { notifications });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
