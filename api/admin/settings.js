import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { findUserById, getSettings, saveSettings } from '../_lib/db.js';

export default async function handler(req, res) {
  const auth = getAuthUser(req);
  if (!auth) return sendJson(res, 401, { error: 'Unauthorized' });

  const me = await findUserById(auth.id);
  if (!me || me.role !== 'admin') {
    return sendJson(res, 403, { error: 'Admin access required' });
  }

  if (req.method === 'GET') {
    const settings = await getSettings();
    return sendJson(res, 200, settings);
  }

  if (req.method === 'PUT') {
    const body = await readBody(req);
    const updated = await saveSettings(me.email, {
      panel_availability: body.panel_availability,
      service_prices: body.service_prices,
    });
    return sendJson(res, 200, updated);
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
