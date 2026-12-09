import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import type { UserRole } from '../../shared/types.js';
import { serverConfig } from '../config.js';
import { getAuthAdmin, getFirestoreAdmin } from '../firebaseAdmin.js';

export interface AuthenticatedUser {
  uid: string;
  email?: string;
  role: UserRole;
  source: 'firebase' | 'demo_token';
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

interface DemoTokenPayload {
  uid: string;
  email?: string;
  role: UserRole;
  exp: number;
}

export function signDemoStaffToken(payload: Omit<DemoTokenPayload, 'exp'>): string {
  const fullPayload: DemoTokenPayload = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12h
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', serverConfig.adminSetupSecret)
    .update(encoded)
    .digest('base64url');
  return `sahai.${encoded}.${sig}`;
}

function verifyDemoStaffToken(token: string): AuthenticatedUser | null {
  if (!token.startsWith('sahai.')) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [, encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', serverConfig.adminSetupSecret)
    .update(encoded)
    .digest('base64url');

  if (
    sig.length !== expectedSig.length ||
    !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as DemoTokenPayload;
    if (Date.now() > parsed.exp) return null;
    if (!['learner', 'teacher', 'admin'].includes(parsed.role)) return null;
    return {
      uid: parsed.uid,
      email: parsed.email,
      role: parsed.role,
      source: 'demo_token',
    };
  } catch {
    return null;
  }
}

export async function authenticateRequest(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  // 1. Check signed server staff token (used for secure demo admin/teacher setup)
  const demoUser = verifyDemoStaffToken(token);
  if (demoUser) {
    req.user = demoUser;
    next();
    return;
  }

  // 2. Verify Firebase ID Token when Firebase Admin SDK is configured
  const authAdmin = getAuthAdmin();
  if (!authAdmin) {
    res.status(401).json({
      error: 'Invalid session token or Firebase Admin is not configured on this server.',
    });
    return;
  }

  try {
    const decoded = await authAdmin.verifyIdToken(token);
    let role: UserRole = 'learner';

    if (decoded.role === 'admin' || decoded.role === 'teacher') {
      role = decoded.role;
    } else {
      const db = getFirestoreAdmin();
      if (db) {
        const snap = await db.collection('users').doc(decoded.uid).get();
        const dbRole = snap.data()?.role;
        if (dbRole === 'admin' || dbRole === 'teacher') {
          role = dbRole;
        }
      }
    }

    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      role,
      source: 'firebase',
    };
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired authentication token' });
  }
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }
    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        error: `Access denied. Required role: ${allowedRoles.join(' or ')}.`,
      });
      return;
    }
    next();
  };
}
