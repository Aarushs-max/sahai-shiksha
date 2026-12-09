import cors from 'cors';
import express from 'express';
import fs from 'fs';
import helmet from 'helmet';
import path from 'path';
import { serverConfig } from './config.js';
import { getFirebaseAdminError, isFirebaseAdminReady } from './firebaseAdmin.js';
import { adminRouter } from './routes/admin.js';
import { aiTutorRouter } from './routes/aiTutor.js';
import { certificatesRouter } from './routes/certificates.js';
import { curriculumRouter } from './routes/curriculum.js';

export function createApp() {
  const app = express();

  app.use(
    helmet({
      contentSecurityPolicy: false,
    })
  );
  app.use(
    cors({
      origin: serverConfig.nodeEnv === 'production' ? serverConfig.clientOrigin : true,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'SahAI Shiksha API',
      institution: 'Nirman Lab, Terna Engineering College',
      geminiConfigured: Boolean(serverConfig.geminiApiKey),
      geminiModel: serverConfig.geminiModel,
      firebaseAdminConfigured: isFirebaseAdminReady(),
      firebaseAdminNote: getFirebaseAdminError(),
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api', curriculumRouter);
  app.use('/api/ai', aiTutorRouter);
  app.use('/api/certificates', certificatesRouter);
  app.use('/api', adminRouter);

  // Serve compiled Vite bundle in production
  const distDir = path.resolve(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return app;
}

const isMainModule =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  path.resolve(process.argv[1]).includes('server');

if (isMainModule) {
  const app = createApp();
  app.listen(serverConfig.port, () => {
    console.log(
      `[SahAI Shiksha API] Listening on http://localhost:${serverConfig.port} (Gemini: ${
        serverConfig.geminiApiKey ? serverConfig.geminiModel : 'not configured'
      })`
    );
  });
}
