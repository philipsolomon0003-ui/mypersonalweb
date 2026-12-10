import http from 'node:http';
import routerHandler from '../api/router.js';

const PORT = Number(process.env.API_PORT || 3001);

const server = http.createServer(async (req, res) => {
  await routerHandler(req, res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`FMT local API server running at http://127.0.0.1:${PORT}`);
});
