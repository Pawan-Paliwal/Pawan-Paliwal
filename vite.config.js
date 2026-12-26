import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { generateGroundedAnswer } from './api/ask.js';

function localAskApiPlugin() {
  return {
    name: 'local-ask-api',
    configureServer(server) {
      server.middlewares.use('/api/ask', async (req, res, next) => {
        if (req.method !== 'POST') {
          if (req.method === 'OPTIONS') {
            res.statusCode = 204;
            res.end();
            return;
          }
          next();
          return;
        }

        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', async () => {
          try {
            const payload = JSON.parse(raw || '{}');
            // Load non-VITE server env vars from `.env` safely inside Vite dev server
            const env = { ...process.env, ...loadEnv('development', process.cwd(), '') };
            const result = await generateGroundedAnswer({
              question: payload.question,
              sources: payload.sources,
              env,
            });
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result.body));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ fallback: true, error: 'Invalid request body' }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localAskApiPlugin()],
  server: {
    port: 5173,
    open: false,
  },
});
