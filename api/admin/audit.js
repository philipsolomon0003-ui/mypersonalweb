import { getAuthUser, sendJson } from '../_lib/auth.js';
import {
  findUserById,
  listAllOrders,
  listAllQuotes,
  listAllTickets,
  listAllUsers,
  listAuditLogs,
  listResellerApplications,
} from '../_lib/db.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;
  if (!authId) return sendJson(res, 401, { error: 'Unauthorized' });
  const me = await findUserById(authId);
  if (!me || me.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required' });

  const [logs, users, orders, quotes, resellers, tickets] = await Promise.all([
    listAuditLogs(),
    listAllUsers(),
    listAllOrders(),
    listAllQuotes(),
    listResellerApplications(),
    listAllTickets(),
  ]);

  return sendJson(res, 200, {
    logs,
    stats: {
      total_users: users.length,
      total_orders: orders.length,
      pending_verification_orders: orders.filter((o) => o.payment_status === 'proof_submitted').length,
      open_quotes: quotes.filter((q) => q.status === 'pending' || q.status === 'new' || q.status === 'reviewing').length,
      pending_resellers: resellers.filter((r) => r.status === 'pending').length,
      open_tickets: tickets.filter((t) => t.status === 'open' || t.status === 'in_progress').length,
    },
  });
}
