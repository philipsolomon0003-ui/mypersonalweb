import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { createQuote, findUserById, listQuotesForUser } from '../_lib/db.js';
import { formatQuoteAlert, sendTelegramAlert } from '../_lib/telegram.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;

  if (req.method === 'GET') {
    if (!authId) return sendJson(res, 401, { error: 'Please log in to view your quotes' });
    const quotes = await listQuotesForUser(authId);
    return sendJson(res, 200, { quotes });
  }

  if (req.method === 'POST') {
    const body = await readBody(req);
    const me = authId ? await findUserById(authId) : null;

    const category = String(body.category || '').trim();
    const requirements = String(body.requirements || body.project_details || '').trim();
    if (!category || !requirements) {
      return sendJson(res, 400, { error: 'Service category and requirements are required' });
    }

    const customer_name = String(body.customer_name || body.name || me?.name || '').trim();
    const customer_email = String(body.customer_email || body.email || me?.email || '')
      .trim()
      .toLowerCase();
    const contact_handle = String(
      body.contact_handle ||
        [body.whatsapp || me?.whatsapp, body.telegram || me?.telegram].filter(Boolean).join(' / ')
    ).trim();

    if (!customer_name || !customer_email) {
      return sendJson(res, 400, { error: 'Name and email are required to send a quote' });
    }

    const quote = await createQuote({
      user_id: me ? me.id : null,
      customer_name,
      customer_email,
      contact_handle,
      company_name: String(body.company_name || '').trim(),
      category,
      budget: String(body.budget || body.budget_range || '').trim(),
      timeline: String(body.timeline || '').trim(),
      target_scale: String(body.target_scale || '').trim(),
      requirements,
    });

    await sendTelegramAlert(formatQuoteAlert(quote));
    return sendJson(res, 201, { quote });
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
