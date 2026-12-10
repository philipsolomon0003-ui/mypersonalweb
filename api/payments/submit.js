import { getAuthUser, readBody, sendJson } from '../_lib/auth.js';
import { findUserById, submitPaymentProof } from '../_lib/db.js';
import { formatPaymentProofAlert, sendTelegramAlert } from '../_lib/telegram.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

  const auth = getAuthUser(req);
  const authId = auth?.id || auth?.sub;
  if (!authId) return sendJson(res, 401, { error: 'Unauthorized' });
  const me = await findUserById(authId);
  if (!me) return sendJson(res, 401, { error: 'Account not found' });

  const body = await readBody(req);
  const order_id = String(body.order_id || '').trim();
  const payment_method = String(body.payment_method || '').trim();
  const payment_reference = String(body.payment_reference || '').trim();
  const payment_proof_name = String(body.payment_proof_name || '').trim().slice(0, 140);
  const payment_proof_data = String(body.payment_proof_data || '').trim();

  if (!order_id || !payment_method || (!payment_reference && !payment_proof_data)) {
    return sendJson(res, 400, {
      error: 'Order ID, payment method, and either a transaction reference or proof screenshot are required',
    });
  }

  if (payment_proof_data && payment_proof_data.length > 1_200_000) {
    return sendJson(res, 400, { error: 'Payment proof image is too large (max ~850KB)' });
  }

  const order = await submitPaymentProof(order_id, me.id, {
    payment_method,
    payment_reference,
    payment_proof_name,
    payment_proof_data,
  });

  if (!order) {
    return sendJson(res, 404, { error: 'Order not found for your account' });
  }

  await sendTelegramAlert(formatPaymentProofAlert(order));
  return sendJson(res, 200, { order });
}
