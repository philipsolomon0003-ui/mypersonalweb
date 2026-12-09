import http from 'node:http';
import healthHandler from '../api/health.js';
import registerHandler from '../api/auth/register.js';
import loginHandler from '../api/auth/login.js';
import meHandler from '../api/auth/me.js';
import ordersHandler from '../api/orders/index.js';
import catalogHandler from '../api/public/catalog.js';
import adminUsersHandler from '../api/admin/users.js';
import adminOrdersHandler from '../api/admin/orders.js';
import adminSettingsHandler from '../api/admin/settings.js';

const ROUTES = {
  '/api/health': healthHandler,
  '/api/auth/register': registerHandler,
  '/api/auth/login': loginHandler,
  '/api/auth/me': meHandler,
  '/api/orders': ordersHandler,
  '/api/public/catalog': catalogHandler,
  '/api/admin/users': adminUsersHandler,
  '/api/admin/orders': adminOrdersHandler,
  '/api/admin/settings': adminSettingsHandler,
};

const PORT = Number(process.env.API_PORT || 3001);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const handler = ROUTES[pathname];

  if (!handler) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: `Not found: ${pathname}` }));
    return;
  }

  try {
    await handler(req, res);
  } catch (err) {
    console.error('[API ERROR]', pathname, err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Internal server error' }));
    }
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`FMT local API server running at http://127.0.0.1:${PORT}`);
});
