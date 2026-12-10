export async function sendTelegramAlert(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { sent: false, reason: 'not_configured' };

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
    });
    return { sent: res.ok };
  } catch (err) {
    return { sent: false, reason: err?.message || 'network_error' };
  }
}

export function formatSignupAlert(user) {
  return [
    '🆕 NEW ACCOUNT REGISTERED — Famous Media Tech',
    `Name: ${user.name}`,
    `Email: ${user.email}`,
    `Role: ${user.role}`,
    `WhatsApp: ${user.whatsapp || 'Not provided'}`,
    `Telegram: ${user.telegram || 'Not provided'}`,
    `Country: ${user.country || 'Not provided'}`,
    `Device: ${user.device || 'Not provided'}`,
  ].join('\n');
}

export function formatOrderAlert(order) {
  return [
    `📦 NEW ${String(order.service_type || 'ORDER').toUpperCase()} — ${order.id}`,
    `Customer: ${order.customer_name} (${order.customer_role || 'guest'})`,
    `Email: ${order.customer_email || 'N/A'}`,
    `WhatsApp: ${order.customer_whatsapp || 'N/A'}`,
    `Telegram: ${order.customer_telegram || 'N/A'}`,
    `Plan: ${order.plan_name || 'N/A'} (${order.amount_label || 'Custom'})`,
    order.device ? `Device: ${order.device}` : '',
    order.country ? `Country: ${order.country}` : '',
    order.rebrand_brand_name ? `Brand Name: ${order.rebrand_brand_name}` : '',
    order.rebrand_app ? `Target App: ${order.rebrand_app} (${order.rebrand_platform || ''})` : '',
    order.rebrand_logo_name ? `Uploaded Logo: ${order.rebrand_logo_name}` : '',
    order.message ? `Message: ${order.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatQuoteAlert(q) {
  return [
    `🧾 NEW QUOTE REQUEST — ${q.id}`,
    `Category: ${q.category}`,
    `Name: ${q.customer_name} (${q.company_name || 'Individual'})`,
    `Email: ${q.customer_email}`,
    `Contact: ${q.contact_handle || 'N/A'}`,
    q.timeline ? `Timeline: ${q.timeline}` : '',
    q.budget ? `Budget: ${q.budget}` : '',
    `Requirements: ${q.requirements}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatPaymentProofAlert(order) {
  return [
    `💳 PAYMENT PROOF SUBMITTED — ${order.id}`,
    `Customer: ${order.customer_name} (${order.customer_email})`,
    `Method: ${order.payment_method}`,
    `Reference: ${order.payment_reference}`,
    order.payment_proof_name ? `Screenshot: ${order.payment_proof_name}` : '',
    'Review & verify inside /admin.',
  ]
    .filter(Boolean)
    .join('\n');
}
