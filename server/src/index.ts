import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { getTelemetry } from './telemetry.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOST = '0.0.0.0';
const PORT = Number(process.env.PORT) || 3001;
const CLIENT_DIST_DIR = path.resolve(__dirname, '../../client/dist');

const app = express();
app.disable('x-powered-by');

// Baseline security headers for both API responses and static assets.
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    ok: true,
    service: 'wiredaltgirl.xyz',
    uptimeSec: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/telemetry', async (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store');
  const telemetry = await getTelemetry();
  res.json(telemetry);
});

// Return JSON 404 for unknown API paths instead of falling through to the SPA.
app.all('/api/{*splat}', (_req: Request, res: Response) => {
  res.status(404).json({ ok: false, error: 'Not Found' });
});

if (fs.existsSync(CLIENT_DIST_DIR)) {
  app.use(
    express.static(CLIENT_DIST_DIR, {
      index: false,
      maxAge: '1h',
    }),
  );

  // Express 5 wildcard syntax for SPA client-side routes.
  app.get('/{*splat}', (_req: Request, res: Response) => {
    res.sendFile(path.join(CLIENT_DIST_DIR, 'index.html'));
  });
} else {
  app.get('/', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'wiredaltgirl.xyz',
      mode: 'api-only',
      hint: 'Run "npm run build" to serve client/dist from Express.',
    });
  });
}

app.listen(PORT, HOST, () => {
  console.log(`[wiredaltgirl/server] listening on http://${HOST}:${PORT}`);
});
