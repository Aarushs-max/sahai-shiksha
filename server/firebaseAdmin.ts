import admin from 'firebase-admin';
import { serverConfig } from './config.js';

let initialized = false;
let initError: string | null = null;

export function initFirebaseAdmin(): boolean {
  if (initialized) return true;
  if (admin.apps.length > 0) {
    initialized = true;
    return true;
  }

  try {
    if (serverConfig.firebaseServiceAccountJson) {
      const parsed = JSON.parse(serverConfig.firebaseServiceAccountJson);
      admin.initializeApp({
        credential: admin.credential.cert(parsed),
      });
      initialized = true;
      return true;
    }

    if (serverConfig.googleAppCredentials) {
      admin.initializeApp({
        credential: admin.credential.applicationDefault(),
      });
      initialized = true;
      return true;
    }
  } catch (err) {
    initError = err instanceof Error ? err.message : 'Firebase Admin initialization failed';
    console.warn('[FirebaseAdmin] Disabled:', initError);
  }
  return false;
}

export function isFirebaseAdminReady(): boolean {
  return initialized || initFirebaseAdmin();
}

export function getFirebaseAdminError(): string | null {
  return initError;
}

export function getFirestoreAdmin() {
  if (!isFirebaseAdminReady()) return null;
  return admin.firestore();
}

export function getAuthAdmin() {
  if (!isFirebaseAdminReady()) return null;
  return admin.auth();
}
