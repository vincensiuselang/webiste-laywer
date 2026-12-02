import {
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { SEED_ARTICLES } from '../data/firmData';
import { auth, db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import {
  sanitizeArticleInput,
  validateArticleInput,
  validateConsultationInput,
} from '../lib/validation';
import {
  Article,
  ArticleCategory,
  ArticleInput,
  ArticleStatus,
  Consultation,
  ConsultationStatus,
  CoverPreset,
} from '../types/legal';

export function mapTimestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (val && typeof val === 'object' && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === 'string') {
    return val;
  }
  return new Date().toISOString();
}

export function mapDocToArticle(id: string, data: Record<string, unknown>): Article {
  return {
    id,
    title: String(data.title ?? ''),
    slug: String(data.slug ?? ''),
    category: data.category as ArticleCategory,
    excerpt: String(data.excerpt ?? ''),
    content: String(data.content ?? ''),
    authorName: String(data.authorName ?? ''),
    authorRole: String(data.authorRole ?? ''),
    coverPreset: (data.coverPreset as CoverPreset) || 'editorial-desk',
    coverImageUrl: String(data.coverImageUrl ?? ''),
    readingTimeMinutes: Number(data.readingTimeMinutes ?? 4),
    status: (data.status as ArticleStatus) || 'draft',
    videoUrl: String(data.videoUrl ?? ''),
    authorUid: String(data.authorUid ?? ''),
    createdAt: mapTimestampToIso(data.createdAt),
    updatedAt: mapTimestampToIso(data.updatedAt),
  };
}

export function mapDocToConsultation(
  id: string,
  data: Record<string, unknown>
): Consultation {
  return {
    id,
    fullName: String(data.fullName ?? ''),
    email: String(data.email ?? ''),
    phone: String(data.phone ?? ''),
    practiceArea: String(data.practiceArea ?? ''),
    message: String(data.message ?? ''),
    status: (data.status as ConsultationStatus) || 'new',
    createdAt: mapTimestampToIso(data.createdAt),
  };
}

export async function createArticle(rawInput: ArticleInput): Promise<string> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Anda harus masuk sebagai admin untuk membuat artikel.');
  }

  const sanitized = sanitizeArticleInput(rawInput);
  const validationError = validateArticleInput(sanitized);
  if (validationError) {
    throw new Error(validationError);
  }

  const newRef = doc(collection(db, 'articles'));
  const path = `articles/${newRef.id}`;

  try {
    await setDoc(newRef, {
      ...sanitized,
      authorUid: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateArticle(
  articleId: string,
  rawInput: ArticleInput
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Anda harus masuk sebagai admin untuk memperbarui artikel.');
  }

  const sanitized = sanitizeArticleInput(rawInput);
  const validationError = validateArticleInput(sanitized);
  if (validationError) {
    throw new Error(validationError);
  }

  const docRef = doc(db, 'articles', articleId);
  const path = `articles/${articleId}`;

  try {
    await updateDoc(docRef, {
      title: sanitized.title,
      slug: sanitized.slug,
      category: sanitized.category,
      excerpt: sanitized.excerpt,
      content: sanitized.content,
      authorName: sanitized.authorName,
      authorRole: sanitized.authorRole,
      coverPreset: sanitized.coverPreset,
      coverImageUrl: sanitized.coverImageUrl,
      readingTimeMinutes: sanitized.readingTimeMinutes,
      status: sanitized.status,
      videoUrl: sanitized.videoUrl,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function toggleArticleStatus(
  article: Article,
  nextStatus: ArticleStatus
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Anda harus masuk sebagai admin untuk mengubah status artikel.');
  }

  const docRef = doc(db, 'articles', article.id);
  const path = `articles/${article.id}`;

  try {
    await updateDoc(docRef, {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteArticle(articleId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Anda harus masuk sebagai admin untuk menghapus artikel.');
  }

  const docRef = doc(db, 'articles', articleId);
  const path = `articles/${articleId}`;

  try {
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedStarterArticlesToFirestore(): Promise<number> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Anda harus masuk sebagai admin untuk mengimpor artikel awal.');
  }

  const batch = writeBatch(db);
  for (const seed of SEED_ARTICLES) {
    const newRef = doc(collection(db, 'articles'));
    const sanitized = sanitizeArticleInput({
      title: seed.title,
      slug: seed.slug,
      category: seed.category,
      excerpt: seed.excerpt,
      content: seed.content,
      authorName: seed.authorName,
      authorRole: seed.authorRole,
      coverPreset: seed.coverPreset,
      coverImageUrl: '',
      readingTimeMinutes: seed.readingTimeMinutes,
      status: 'published',
    });
    batch.set(newRef, {
      ...sanitized,
      authorUid: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
    return SEED_ARTICLES.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'articles');
  }
}

export async function submitConsultation(input: {
  fullName: string;
  email: string;
  phone: string;
  practiceArea: string;
  message: string;
}): Promise<string> {
  const trimmed = {
    fullName: input.fullName.trim().slice(0, 120),
    email: input.email.trim().slice(0, 150),
    phone: input.phone.trim().slice(0, 40),
    practiceArea: input.practiceArea.trim().slice(0, 80),
    message: input.message.trim().slice(0, 2000),
  };

  const err = validateConsultationInput(trimmed);
  if (err) {
    throw new Error(err);
  }

  const newRef = doc(collection(db, 'consultations'));
  const path = `consultations/${newRef.id}`;

  try {
    await setDoc(newRef, {
      ...trimmed,
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return newRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateConsultationStatus(
  consultationId: string,
  status: ConsultationStatus
): Promise<void> {
  const docRef = doc(db, 'consultations', consultationId);
  try {
    await updateDoc(docRef, { status });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `consultations/${consultationId}`
    );
  }
}

export async function deleteConsultation(consultationId: string): Promise<void> {
  const docRef = doc(db, 'consultations', consultationId);
  try {
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.DELETE,
      `consultations/${consultationId}`
    );
  }
}
