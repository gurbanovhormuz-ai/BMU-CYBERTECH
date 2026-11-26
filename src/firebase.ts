import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const BOOTSTRAPPED_ADMIN_EMAIL = 'gurbanovhormuz@gmail.com';

export const COURSE_OPTIONS = ['1', '2', '3', '4', 'Magistr'] as const;
export type CourseOption = (typeof COURSE_OPTIONS)[number];

export const INTEREST_AREA_OPTIONS = [
  'Blue Team / SOC',
  'Red Team / Pentesting',
  'GRC',
  'OSINT',
  'Ümumi',
] as const;
export type InterestAreaOption = (typeof INTEREST_AREA_OPTIONS)[number];

export type RegistrationStatus = 'pending' | 'invited';

export const VALIDATION_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,
  universityMajorMin: 2,
  universityMajorMax: 120,
  whatsappMin: 9,
  whatsappMax: 25,
  motivationMax: 500,
  whatsappLinkMin: 10,
  whatsappLinkMax: 300,
} as const;

export const WHATSAPP_PHONE_REGEX = /^\+994[0-9\s\-()]{7,20}$/;
export const WHATSAPP_LINK_REGEX = /^https:\/\/(chat\.whatsapp\.com|wa\.me)\/[A-Za-z0-9_\-/?=&]+$/;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
