import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { findUserById, listResellerApplications, updateResellerApplicationAdmin } from '../_lib/db.js';

const ALLOWED_STATUSES = new Set(['pending', 'approved', 'rejected']);

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;
  if (!authId) return sendJson(res, 401, { error: 'Unauthorized' });
  const me = await findUserById(authId);
  if (!me || me.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required' });

  if (req.method === 'GET') {
    const applications = await listResellerApplications();
    return sendJson(res, 200, { applications });
  }

  if (req.method === 'PATCH') {
    const body = await readBody(req);
    const id = String(body.id || '').trim();
    if (!id) return sendJson(res, 400, { error: 'Application ID is required' });

    const status = String(body.status || '');
    if (!ALLOWED_STATUSES.has(status)) {
      return sendJson(res, 400, { error: 'Invalid reseller status' });
    }

    const updated = await updateResellerApplicationAdmin(id, me.email, {
      status,
      admin_note: body.admin_note !== undefined ? String(body.admin_note) : undefined,
    });
    if (!updated) return sendJson(res, 404, { error: 'Application not found' });
    return sendJson(res, 200, { application: updated });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
