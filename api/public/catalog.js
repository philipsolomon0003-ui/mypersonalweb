import { sendJson } from '../_lib/auth.js';
import { getSettings } from '../_lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }
  const settings = await getSettings();
  return sendJson(res, 200, settings);
}
