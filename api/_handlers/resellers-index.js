import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import {
  createResellerApplication,
  createResellerCustomer,
  findUserById,
  listResellerApplications,
  listResellerCustomers,
} from '../_lib/db.js';
import { sendTelegramAlert } from '../_lib/telegram.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;
  if (!authId) return sendJson(res, 401, { error: 'Please log in first' });
  const me = await findUserById(authId);
  if (!me) return sendJson(res, 401, { error: 'Account not found' });

  if (req.method === 'GET') {
    const allApps = await listResellerApplications();
    const myApp = allApps.find((a) => a.user_id === me.id) || null;
    const customers =
      me.role === 'admin' || me.reseller_status === 'approved'
        ? await listResellerCustomers(me.id)
        : [];
    return sendJson(res, 200, {
      reseller_status: me.reseller_status || 'none',
      application: myApp,
      customers,
    });
  }

  if (req.method === 'POST') {
    const body = await readBody(req);
    const action = String(body.action || 'apply');

    if (action === 'add_customer') {
      if (me.role !== 'admin' && me.reseller_status !== 'approved') {
        return sendJson(res, 403, { error: 'Your reseller application must be approved first' });
      }
      const client_name = String(body.client_name || body.customer_name || '').trim();
      if (!client_name) {
        return sendJson(res, 400, { error: 'Client name is required' });
      }
      const customer = await createResellerCustomer(me.id, {
        client_name,
        whatsapp: String(body.whatsapp || body.contact || '').trim(),
        telegram: String(body.telegram || '').trim(),
        plan_label: String(body.plan_label || `${body.panel_name || 'Panel'} • ${body.plan_duration || '12 Months'}`).trim(),
        expiry_date: String(body.expiry_date || '').trim(),
        status: String(body.status || 'active').trim(),
        notes: String(body.notes || '').trim(),
      });
      return sendJson(res, 201, { customer });
    }

    const experience = String(body.experience || '').trim();
    const expected_volume = String(body.expected_volume || body.monthly_volume || '').trim();
    if (!experience || !expected_volume) {
      return sendJson(res, 400, { error: 'Experience and estimated monthly volume are required' });
    }

    const application = await createResellerApplication({
      user_id: me.id,
      applicant_name: me.name,
      applicant_email: me.email,
      whatsapp: String(body.whatsapp || me.whatsapp || '').trim(),
      telegram: String(body.telegram || me.telegram || '').trim(),
      country: String(body.country || me.country || '').trim(),
      expected_volume,
      experience: `${experience}${body.preferred_panels ? ` | Panels: ${body.preferred_panels}` : ''}`,
    });

    await sendTelegramAlert(
      [
        '🆕 NEW RESELLER APPLICATION — Famous Media Tech',
        `Name: ${application.applicant_name}`,
        `Email: ${application.applicant_email}`,
        application.whatsapp ? `WhatsApp: ${application.whatsapp}` : '',
        application.telegram ? `Telegram: ${application.telegram}` : '',
        `Expected Volume: ${application.expected_volume}`,
        `Experience: ${application.experience}`,
      ]
        .filter(Boolean)
        .join('\n')
    );

    return sendJson(res, 201, { application });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
