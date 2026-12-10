import { sendJson } from './_lib/auth.js';
import healthHandler from './_handlers/health.js';
import registerHandler from './_handlers/auth-register.js';
import loginHandler from './_handlers/auth-login.js';
import meHandler from './_handlers/auth-me.js';
import ordersHandler from './_handlers/orders-index.js';
import catalogHandler from './_handlers/public-catalog.js';
import quotesHandler from './_handlers/quotes-index.js';
import paymentSubmitHandler from './_handlers/payments-submit.js';
import resellersHandler from './_handlers/resellers-index.js';
import ticketsHandler from './_handlers/tickets-index.js';
import notificationsHandler from './_handlers/notifications-index.js';
import adminUsersHandler from './_handlers/admin-users.js';
import adminOrdersHandler from './_handlers/admin-orders.js';
import adminSettingsHandler from './_handlers/admin-settings.js';
import adminQuotesHandler from './_handlers/admin-quotes.js';
import adminResellersHandler from './_handlers/admin-resellers.js';
import adminTicketsHandler from './_handlers/admin-tickets.js';
import adminAuditHandler from './_handlers/admin-audit.js';

const ROUTES = {
  health: healthHandler,
  'auth/register': registerHandler,
  'auth/login': loginHandler,
  'auth/me': meHandler,
  orders: ordersHandler,
  'public/catalog': catalogHandler,
  quotes: quotesHandler,
  'payments/submit': paymentSubmitHandler,
  resellers: resellersHandler,
  tickets: ticketsHandler,
  notifications: notificationsHandler,
  'admin/users': adminUsersHandler,
  'admin/orders': adminOrdersHandler,
  'admin/settings': adminSettingsHandler,
  'admin/quotes': adminQuotesHandler,
  'admin/resellers': adminResellersHandler,
  'admin/tickets': adminTicketsHandler,
  'admin/audit': adminAuditHandler,
};

export default async function handler(req, res) {
  const url = new URL(req.url || '/', 'http://127.0.0.1');
  const queryRoute = req.query?.__route ?? url.searchParams.get('__route');
  const rawRoute = Array.isArray(queryRoute)
    ? queryRoute.join('/')
    : queryRoute || url.pathname.replace(/^\/api\/?/, '');
  const cleanRoute = String(rawRoute || '').replace(/^\/+|\/+$/g, '');

  const fn = ROUTES[cleanRoute];
  if (!fn) {
    return sendJson(res, 404, { error: 'API route not found' });
  }

  try {
    await fn(req, res);
  } catch (err) {
    console.error('[FMT API error]', err);
    if (!res.headersSent) {
      return sendJson(res, 500, { error: 'Internal server error' });
    }
  }
}
