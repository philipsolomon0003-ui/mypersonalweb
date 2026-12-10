import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { findUserById, listAllOrders, updateOrderAdmin } from '../_lib/db.js';

const ALLOWED_STATUSES = new Set([
  'pending',
  'pending_verification',
  'confirmed',
  'paid',
  'active',
  'delivered',
  'cancelled',
]);

export default async function handler(req, res) {
  const auth = getAuthUser(req);
  if (!auth) return sendJson(res, 401, { error: 'Unauthorized' });

  const me = await findUserById(auth.id);
  if (!me || me.role !== 'admin') {
    return sendJson(res, 403, { error: 'Admin access required' });
  }

  if (req.method === 'GET') {
    const orders = await listAllOrders();
    return sendJson(res, 200, { orders });
  }

  if (req.method === 'PATCH') {
    const body = await readBody(req);
    const id = String(body.id || '').trim();
    if (!id) return sendJson(res, 400, { error: 'Order ID is required' });

    const nextStatus = body.status !== undefined ? String(body.status) : undefined;
    if (nextStatus !== undefined && !ALLOWED_STATUSES.has(nextStatus)) {
      return sendJson(res, 400, { error: 'Invalid order status' });
    }

    const updated = await updateOrderAdmin(id, me.email, {
      status: nextStatus,
      payment_status: body.payment_status !== undefined ? String(body.payment_status) : undefined,
      admin_notes: body.admin_notes !== undefined ? String(body.admin_notes) : undefined,
    });
    if (!updated) return sendJson(res, 404, { error: 'Order not found' });
    return sendJson(res, 200, { order: updated });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
