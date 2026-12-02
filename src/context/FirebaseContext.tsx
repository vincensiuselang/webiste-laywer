import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { SEED_ARTICLES } from '../data/firmData';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  testFirestoreConnection,
} from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { mapDocToArticle, mapDocToConsultation } from '../services/legalService';
import { Article, Consultation } from '../types/legal';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminChecking: boolean;
  articles: Article[];
  firestoreArticles: Article[];
  articlesLoading: boolean;
  usingSeedFallback: boolean;
  consultations: Consultation[];
  consultationsLoading: boolean;
  authError: string | null;
  authSubmitting: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  sendVerificationEmail: () => Promise<boolean>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isBootstrapped, setIsBootstrapped] = useState(false);
  const [adminChecking, setAdminChecking] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [firestoreArticles, setFirestoreArticles] = useState<Article[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(true);

  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [consultationsLoading, setConsultationsLoading] = useState(false);

  useEffect(() => {
    void testFirestoreConnection();

    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);

      if (!nextUser) {
        setIsAdmin(false);
        setIsBootstrapped(false);
        setAdminChecking(false);
        setAuthReady(true);
        return;
      }

      const bootstrapped =
        Boolean(nextUser.emailVerified) &&
        nextUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

      if (bootstrapped) {
        setIsBootstrapped(true);
        setIsAdmin(true);
        setAdminChecking(false);
        setAuthReady(true);
        return;
      }

      setIsBootstrapped(false);
      setAdminChecking(true);
      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(Boolean(nextUser.emailVerified && adminSnap.exists()));
      } catch {
        setIsAdmin(false);
      } finally {
        setAdminChecking(false);
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady) return;

    setArticlesLoading(true);
    const articlesRef = collection(db, 'articles');

    const articlesQuery = isBootstrapped
      ? query(articlesRef, orderBy('updatedAt', 'desc'))
      : query(articlesRef, where('status', '==', 'published'));

    const unsub = onSnapshot(
      articlesQuery,
      (snapshot) => {
        const list = snapshot.docs.map((d) =>
          mapDocToArticle(d.id, d.data() as Record<string, unknown>)
        );
        list.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
        setFirestoreArticles(list);
        setArticlesLoading(false);
      },
      (error) => {
        setArticlesLoading(false);
        handleFirestoreError(error, OperationType.LIST, 'articles');
      }
    );

    return () => unsub();
  }, [authReady, isBootstrapped]);

  useEffect(() => {
    if (!authReady || !isBootstrapped) {
      setConsultations([]);
      setConsultationsLoading(false);
      return;
    }

    setConsultationsLoading(true);
    const q = query(collection(db, 'consultations'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const rows = snapshot.docs.map((d) =>
          mapDocToConsultation(d.id, d.data() as Record<string, unknown>)
        );
        setConsultations(rows);
        setConsultationsLoading(false);
      },
      (error) => {
        setConsultationsLoading(false);
        handleFirestoreError(error, OperationType.LIST, 'consultations');
      }
    );

    return () => unsub();
  }, [authReady, isBootstrapped]);

  const fallbackArticles: Article[] = useMemo(
    () =>
      SEED_ARTICLES.map((item, idx) => ({
        ...item,
        id: `seed-article-${idx + 1}`,
      })),
    []
  );

  const usingSeedFallback = !articlesLoading && firestoreArticles.length === 0;
  const articles = usingSeedFallback ? fallbackArticles : firestoreArticles;

  const signInWithEmail = async (email: string, password: string) => {
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      const code =
        error && typeof error === 'object' && 'code' in error
          ? String((error as { code: unknown }).code)
          : '';

      switch (code) {
        case 'auth/invalid-email':
          setAuthError('Format email tidak valid.');
          break;
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          setAuthError('Email atau kata sandi salah.');
          break;
        case 'auth/user-disabled':
          setAuthError('Akun ini telah dinonaktifkan.');
          break;
        case 'auth/too-many-requests':
          setAuthError(
            'Terlalu banyak percobaan gagal. Silakan coba lagi beberapa saat lagi.'
          );
          break;
        default:
          setAuthError('Gagal masuk. Periksa kembali email dan kata sandi Anda.');
      }
    } finally {
      setAuthSubmitting(false);
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  const sendVerificationEmail = async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    setAuthError(null);
    try {
      await sendEmailVerification(auth.currentUser);
      return true;
    } catch {
      setAuthError('Gagal mengirim email verifikasi. Silakan coba lagi.');
      return false;
    }
  };

  const value: FirebaseContextValue = {
    user,
    authReady,
    isAdmin,
    adminChecking,
    articles,
    firestoreArticles,
    articlesLoading,
    usingSeedFallback,
    consultations,
    consultationsLoading,
    authError,
    authSubmitting,
    signInWithEmail,
    signOutUser,
    sendVerificationEmail,
  };

  return (
    <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>
  );
}

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase harus digunakan di dalam FirebaseProvider.');
  }
  return ctx;
}
