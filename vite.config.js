import { fileURLToPath } from 'node:url';
import express from 'express';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { studioApi } from './server/api.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['STUDIO_', 'RESEND_', 'OPENAI_']);
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value;
  const mount = server => {
    const app = express();
    app.use('/api', studioApi());
    server.middlewares.use(app);
  };
  return {
    plugins: [react(), { name: 'studio-api', configureServer: mount, configurePreviewServer: mount }],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  };
});

