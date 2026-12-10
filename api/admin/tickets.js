import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { findUserById, listAllTickets, updateTicketAdmin } from '../_lib/db.js';

const ALLOWED_STATUSES = new Set(['open', 'in_progress', 'resolved', 'closed']);

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;
  if (!authId) return sendJson(res, 401, { error: 'Unauthorized' });
  const me = await findUserById(authId);
  if (!me || me.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required' });

  if (req.method === 'GET') {
    const tickets = await listAllTickets();
    return sendJson(res, 200, { tickets });
  }

  if (req.method === 'PATCH') {
    const body = await readBody(req);
    const id = String(body.id || '').trim();
    if (!id) return sendJson(res, 400, { error: 'Ticket ID is required' });

    const nextStatus = body.status !== undefined ? String(body.status) : undefined;
    if (nextStatus !== undefined && !ALLOWED_STATUSES.has(nextStatus)) {
      return sendJson(res, 400, { error: 'Invalid ticket status' });
    }

    const updated = await updateTicketAdmin(id, me.email, {
      status: nextStatus,
      admin_reply: body.admin_reply !== undefined ? String(body.admin_reply) : undefined,
    });
    if (!updated) return sendJson(res, 404, { error: 'Ticket not found' });
    return sendJson(res, 200, { ticket: updated });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
