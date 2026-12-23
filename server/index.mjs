import { makeServer } from './api.mjs';
const port = Number(process.env.PORT || 3001);
const server = await makeServer();
server.listen(port, '0.0.0.0', () => console.log(`Склейка: http://localhost:${port}`));
