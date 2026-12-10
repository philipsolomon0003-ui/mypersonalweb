import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { createTicket, findUserById, listTicketsForUser } from '../_lib/db.js';
import { sendTelegramAlert } from '../_lib/telegram.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;
  if (!authId) return sendJson(res, 401, { error: 'Unauthorized' });
  const me = await findUserById(authId);
  if (!me) return sendJson(res, 401, { error: 'Account not found' });

  if (req.method === 'GET') {
    const tickets = await listTicketsForUser(me.id);
    return sendJson(res, 200, { tickets });
  }

  if (req.method === 'POST') {
    const body = await readBody(req);
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();
    if (!subject || !message) {
      return sendJson(res, 400, { error: 'Subject and message are required' });
    }

    const ticket = await createTicket({
      user_id: me.id,
      customer_name: me.name,
      customer_email: me.email,
      subject,
      category: String(body.category || body.priority || 'Technical Support').trim(),
      order_ref: String(body.order_ref || '').trim(),
      message,
    });

    await sendTelegramAlert(
      [
        '🎫 NEW SUPPORT TICKET — Famous Media Tech',
        `Client: ${me.name} (${me.email})`,
        `Category: ${ticket.category}`,
        `Subject: ${ticket.subject}`,
      ].join('\n')
    );

    return sendJson(res, 201, { ticket });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
