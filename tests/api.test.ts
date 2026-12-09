import { EventEmitter } from 'events';
import { PassThrough } from 'stream';
import type { Express } from 'express';
import { describe, expect, it } from 'vitest';
import { createApp } from '../server/index.js';

const app = createApp();

async function callApp(
  expressApp: Express,
  opts: {
    method?: string;
    url: string;
    headers?: Record<string, string>;
    body?: unknown;
  }
): Promise<{ status: number; json: () => unknown }> {
  return new Promise((resolve, reject) => {
    const reqStream = new PassThrough();
    const rawBody = opts.body !== undefined ? JSON.stringify(opts.body) : '';
    const headers: Record<string, string> = {
      host: 'localhost:4000',
      ...(opts.headers || {}),
    };
    if (opts.body !== undefined) {
      headers['content-type'] = 'application/json';
      headers['content-length'] = String(Buffer.byteLength(rawBody));
    }

    const req = Object.assign(reqStream, {
      method: opts.method || 'GET',
      url: opts.url,
      headers,
      socket: { remoteAddress: '127.0.0.1' },
      connection: { remoteAddress: '127.0.0.1' },
    });

    const resEmitter = new EventEmitter() as EventEmitter & {
      statusCode: number;
      headersSent: boolean;
      _headers: Record<string, string>;
      _chunks: Buffer[];
      setHeader: (k: string, v: string) => void;
      getHeader: (k: string) => string | undefined;
      removeHeader: (k: string) => void;
      writeHead: (code: number) => void;
      write: (chunk: Buffer | string) => boolean;
      end: (chunk?: Buffer | string) => void;
    };

    resEmitter.statusCode = 200;
    resEmitter.headersSent = false;
    resEmitter._headers = {};
    resEmitter._chunks = [];

    resEmitter.setHeader = (k: string, v: string) => {
      resEmitter._headers[k.toLowerCase()] = String(v);
    };
    resEmitter.getHeader = (k: string) => resEmitter._headers[k.toLowerCase()];
    resEmitter.removeHeader = (k: string) => {
      delete resEmitter._headers[k.toLowerCase()];
    };
    resEmitter.writeHead = (code: number) => {
      resEmitter.statusCode = code;
      resEmitter.headersSent = true;
    };
    resEmitter.write = (chunk: Buffer | string) => {
      resEmitter._chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      return true;
    };
    resEmitter.end = (chunk?: Buffer | string) => {
      if (chunk) {
        resEmitter._chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      resEmitter.headersSent = true;
      const text = Buffer.concat(resEmitter._chunks).toString('utf-8');
      resolve({
        status: resEmitter.statusCode,
        json: () => JSON.parse(text),
      });
    };

    try {
      (expressApp as unknown as (r: unknown, s: unknown) => void)(req, resEmitter);
      if (rawBody) reqStream.push(rawBody);
      reqStream.push(null);
    } catch (err) {
      reject(err);
    }
  });
}

describe('SahAI Shiksha Backend API', () => {
  it('returns health status and curriculum', async () => {
    const healthRes = await callApp(app, { url: '/api/health' });
    expect(healthRes.status).toBe(200);
    const health = healthRes.json() as { status: string; service: string };
    expect(health.status).toBe('ok');
    expect(health.service).toBe('SahAI Shiksha API');

    const lessonsRes = await callApp(app, { url: '/api/lessons' });
    expect(lessonsRes.status).toBe(200);
    const lessonsData = lessonsRes.json() as { lessons: unknown[] };
    expect(lessonsData.lessons.length).toBeGreaterThanOrEqual(18);
  });

  it('enforces RBAC on /api/admin/overview', async () => {
    const unauth = await callApp(app, { url: '/api/admin/overview' });
    expect(unauth.status).toBe(401);

    const badSecret = await callApp(app, {
      method: 'POST',
      url: '/api/auth/setup-demo-role',
      body: { setupSecret: 'wrong', role: 'admin' },
    });
    expect(badSecret.status).toBe(403);

    const setupOk = await callApp(app, {
      method: 'POST',
      url: '/api/auth/setup-demo-role',
      body: { setupSecret: 'sahai-nirman-setup-2026', role: 'admin' },
    });
    expect(setupOk.status).toBe(200);
    const { token } = setupOk.json() as { token: string };

    const authed = await callApp(app, {
      url: '/api/admin/overview',
      headers: { authorization: `Bearer ${token}` },
    });
    expect(authed.status).toBe(200);
    const overview = authed.json() as { metrics: { totalCategories: number } };
    expect(overview.metrics.totalCategories).toBe(6);
  });

  it('returns local rule-based mode on /api/ai/status', async () => {
    const res = await callApp(app, {
      method: 'GET',
      url: '/api/ai/status',
    });
    expect(res.status).toBe(200);
    const data = res.json() as { mode: string; configured: boolean };
    expect(data.configured).toBe(true);
    expect(data.mode).toBe('local_rule_based');
  });

  it('issues and verifies completion certificates only when criteria met', async () => {
    const rejectIncomplete = await callApp(app, {
      method: 'POST',
      url: '/api/certificates',
      body: {
        certificateId: 'SAHAI-TEST-01',
        uid: 'u1',
        profileId: 'p1',
        learnerName: 'Test Learner',
        categoryId: 'basic-english',
        completedLessonCount: 1,
        passedQuizScore: 80,
      },
    });
    expect(rejectIncomplete.status).toBe(403);

    const issueRes = await callApp(app, {
      method: 'POST',
      url: '/api/certificates',
      body: {
        certificateId: 'SAHAI-TEST-CERT-99',
        uid: 'u1',
        profileId: 'p1',
        learnerName: 'Meera Deshmukh',
        categoryId: 'basic-english',
        completedLessonCount: 3,
        passedQuizScore: 100,
      },
    });
    expect(issueRes.status).toBe(201);

    const verifyRes = await callApp(app, {
      url: '/api/certificates/verify/SAHAI-TEST-CERT-99',
    });
    expect(verifyRes.status).toBe(200);
    const verifyData = verifyRes.json() as {
      found: boolean;
      certificate: { learnerName: string };
    };
    expect(verifyData.found).toBe(true);
    expect(verifyData.certificate.learnerName).toBe('Meera Deshmukh');
  });
});
