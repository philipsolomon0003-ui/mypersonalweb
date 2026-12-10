import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { findUserById, listAllQuotes, updateQuoteAdmin } from '../_lib/db.js';

const ALLOWED_STATUSES = new Set(['pending', 'new', 'reviewing', 'quoted', 'accepted', 'closed']);

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;
  if (!authId) return sendJson(res, 401, { error: 'Unauthorized' });
  const me = await findUserById(authId);
  if (!me || me.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required' });

  if (req.method === 'GET') {
    const quotes = await listAllQuotes();
    return sendJson(res, 200, { quotes });
  }

  if (req.method === 'PATCH') {
    const body = await readBody(req);
    const id = String(body.id || '').trim();
    if (!id) return sendJson(res, 400, { error: 'Quote ID is required' });

    const nextStatus = body.status !== undefined ? String(body.status) : undefined;
    if (nextStatus !== undefined && !ALLOWED_STATUSES.has(nextStatus)) {
      return sendJson(res, 400, { error: 'Invalid quote status' });
    }

    const updated = await updateQuoteAdmin(id, me.email, {
      status: nextStatus,
      quoted_amount: body.quoted_amount !== undefined ? String(body.quoted_amount) : undefined,
      admin_response: body.admin_response !== undefined ? String(body.admin_response) : undefined,
    });
    if (!updated) return sendJson(res, 404, { error: 'Quote not found' });
    return sendJson(res, 200, { quote: updated });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
