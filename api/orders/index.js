import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { createOrder, findUserById, listOrdersForUser } from '../_lib/db.js';
import { formatOrderAlert, sendTelegramAlert } from '../_lib/telegram.js';

export default async function handler(req, res) {
  const auth = getAuthUser(req);

  if (req.method === 'GET') {
    if (!auth) {
      return sendJson(res, 401, { error: 'Please log in to view your orders.' });
    }
    const orders = await listOrdersForUser(auth.id);
    return sendJson(res, 200, { orders });
  }

  if (req.method === 'POST') {
    const body = await readBody(req);
    const currentUser = auth ? await findUserById(auth.id) : null;

    const customerName = String(body.customer_name || currentUser?.name || '').trim();
    if (!customerName) {
      return sendJson(res, 400, { error: 'Your name is required.' });
    }

    const logoData = String(body.rebrand_logo_data || '');
    if (logoData && logoData.length > 2_800_000) {
      return sendJson(res, 400, { error: 'Logo file is too large (max ~2 MB).' });
    }

    const order = await createOrder({
      user_id: currentUser?.id || null,
      customer_name: customerName,
      customer_email: body.customer_email || currentUser?.email || '',
      customer_role: currentUser?.role || body.customer_role || 'guest',
      customer_whatsapp: body.customer_whatsapp || currentUser?.whatsapp || '',
      customer_telegram: body.customer_telegram || currentUser?.telegram || '',
      service_type: body.service_type || 'General Enquiry',
      plan_name: body.plan_name || '',
      amount_label: body.amount_label || '',
      device: body.device || currentUser?.device || '',
      country: body.country || currentUser?.country || '',
      message: body.message || '',
      rebrand_brand_name: body.rebrand_brand_name || '',
      rebrand_colours: body.rebrand_colours || '',
      rebrand_app: body.rebrand_app || '',
      rebrand_platform: body.rebrand_platform || '',
      rebrand_logo_name: body.rebrand_logo_name || '',
      rebrand_logo_data: logoData,
    });

    void sendTelegramAlert(formatOrderAlert(order));
    return sendJson(res, 201, { order });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
