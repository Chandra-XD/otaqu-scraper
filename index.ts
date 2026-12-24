import express from 'express';
import cors from 'cors';
import routes from './routes/routes.js';
import 'dotenv/config';

const app = express();
const parsedPort = Number(process.env.PORT ?? 3000);
const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort < 65536 ? parsedPort : 3000;

app.use(cors());
app.use(routes);

const server = app.listen(port, () => {
  console.log(`App is listening on port ${port}, http://localhost:${port}`);
});

/** Tutup server dengan rapi saat proses dimatikan hosting. */
const shutdown = (signal: string) => {
  console.log(`${signal} diterima, menutup server...`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000).unref();
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
