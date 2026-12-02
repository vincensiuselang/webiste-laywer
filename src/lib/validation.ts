import {
  ARTICLE_CATEGORIES,
  ArticleInput,
  COVER_PRESETS,
} from '../types/legal';

export const BLUEPRINT_LIMITS = {
  article: {
    titleMin: 5,
    titleMax: 180,
    slugMin: 3,
    slugMax: 180,
    slugPattern: /^[a-z0-9-]+$/,
    excerptMin: 10,
    excerptMax: 320,
    contentMin: 20,
    contentMax: 25000,
    authorNameMin: 2,
    authorNameMax: 100,
    authorRoleMin: 2,
    authorRoleMax: 100,
    readingTimeMin: 1,
    readingTimeMax: 120,
    videoUrlMax: 500,
    // Cover images are stored inline as base64 data URLs (no Storage
    // upload). Capped well under Firestore's 1MiB document limit.
    coverImageDataUrlMax: 700_000,
    coverImageDataUrlPattern: /^data:image\/(jpeg|png|webp);base64,/,
  },
  consultation: {
    fullNameMin: 2,
    fullNameMax: 120,
    emailMin: 5,
    emailMax: 150,
    emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phoneMin: 6,
    phoneMax: 40,
    practiceAreaMin: 2,
    practiceAreaMax: 80,
    messageMin: 10,
    messageMax: 2000,
  },
} as const;

export function generateSlug(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, BLUEPRINT_LIMITS.article.slugMax);
}

export function estimateReadingTimeMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 180));
  return Math.min(BLUEPRINT_LIMITS.article.readingTimeMax, minutes);
}

export function validateArticleInput(input: ArticleInput): string | null {
  const L = BLUEPRINT_LIMITS.article;
  const title = input.title.trim();
  const slug = input.slug.trim();
  const excerpt = input.excerpt.trim();
  const content = input.content.trim();
  const authorName = input.authorName.trim();
  const authorRole = input.authorRole.trim();

  if (title.length < L.titleMin || title.length > L.titleMax) {
    return `Judul artikel harus antara ${L.titleMin} hingga ${L.titleMax} karakter.`;
  }
  if (slug.length < L.slugMin || slug.length > L.slugMax || !L.slugPattern.test(slug)) {
    return 'Slug URL hanya boleh berisi huruf kecil, angka, dan tanda hubung (-), minimal 3 karakter.';
  }
  if (!ARTICLE_CATEGORIES.includes(input.category)) {
    return 'Kategori hukum tidak valid.';
  }
  if (excerpt.length < L.excerptMin || excerpt.length > L.excerptMax) {
    return `Ringkasan artikel harus antara ${L.excerptMin} hingga ${L.excerptMax} karakter.`;
  }
  if (content.length < L.contentMin || content.length > L.contentMax) {
    return `Isi artikel harus antara ${L.contentMin} hingga ${L.contentMax} karakter.`;
  }
  if (authorName.length < L.authorNameMin || authorName.length > L.authorNameMax) {
    return `Nama penulis harus antara ${L.authorNameMin} hingga ${L.authorNameMax} karakter.`;
  }
  if (authorRole.length < L.authorRoleMin || authorRole.length > L.authorRoleMax) {
    return `Jabatan penulis harus antara ${L.authorRoleMin} hingga ${L.authorRoleMax} karakter.`;
  }
  if (!COVER_PRESETS.includes(input.coverPreset)) {
    return 'Pilihan sampul artikel tidak valid.';
  }
  if (input.coverPreset === 'custom-upload' && !input.coverImageUrl?.trim()) {
    return 'Unggah gambar sampul terlebih dahulu, atau pilih gaya sampul lain.';
  }
  const coverImageUrl = input.coverImageUrl?.trim();
  if (coverImageUrl && !L.coverImageDataUrlPattern.test(coverImageUrl)) {
    return 'Format gambar sampul tidak valid.';
  }
  if (coverImageUrl && coverImageUrl.length > L.coverImageDataUrlMax) {
    return 'Ukuran gambar sampul terlalu besar untuk disimpan. Coba gambar lain.';
  }
  if (
    !Number.isInteger(input.readingTimeMinutes) ||
    input.readingTimeMinutes < L.readingTimeMin ||
    input.readingTimeMinutes > L.readingTimeMax
  ) {
    return `Estimasi waktu baca harus bilangan bulat antara ${L.readingTimeMin} hingga ${L.readingTimeMax} menit.`;
  }
  const videoUrl = input.videoUrl?.trim();
  if (videoUrl) {
    if (videoUrl.length > L.videoUrlMax) {
      return `Link video terlalu panjang (maksimal ${L.videoUrlMax} karakter).`;
    }
    if (!/^https?:\/\//i.test(videoUrl)) {
      return 'Link video harus diawali dengan http:// atau https://.';
    }
  }
  return null;
}

export function sanitizeArticleInput(input: ArticleInput): ArticleInput {
  const L = BLUEPRINT_LIMITS.article;
  return {
    title: input.title.trim().slice(0, L.titleMax),
    slug: generateSlug(input.slug || input.title),
    category: input.category,
    excerpt: input.excerpt.trim().slice(0, L.excerptMax),
    content: input.content.trim().slice(0, L.contentMax),
    authorName: input.authorName.trim().slice(0, L.authorNameMax),
    authorRole: input.authorRole.trim().slice(0, L.authorRoleMax),
    coverPreset: input.coverPreset,
    // Not sliced: this is a base64 data URL and truncating it would
    // corrupt the encoding. Length is enforced (and rejected, not
    // truncated) in validateArticleInput instead.
    coverImageUrl: (input.coverImageUrl ?? '').trim(),
    readingTimeMinutes: Math.min(
      L.readingTimeMax,
      Math.max(L.readingTimeMin, Math.round(input.readingTimeMinutes))
    ),
    status: input.status === 'published' ? 'published' : 'draft',
    videoUrl: (input.videoUrl ?? '').trim().slice(0, L.videoUrlMax),
  };
}

export function validateConsultationInput(data: {
  fullName: string;
  email: string;
  phone: string;
  practiceArea: string;
  message: string;
}): string | null {
  const L = BLUEPRINT_LIMITS.consultation;
  const fullName = data.fullName.trim();
  const email = data.email.trim();
  const phone = data.phone.trim();
  const practiceArea = data.practiceArea.trim();
  const message = data.message.trim();

  if (fullName.length < L.fullNameMin || fullName.length > L.fullNameMax) {
    return `Nama lengkap harus antara ${L.fullNameMin} hingga ${L.fullNameMax} karakter.`;
  }
  if (
    email.length < L.emailMin ||
    email.length > L.emailMax ||
    !L.emailPattern.test(email)
  ) {
    return 'Masukkan alamat email yang valid.';
  }
  if (phone.length < L.phoneMin || phone.length > L.phoneMax) {
    return `Nomor telepon harus antara ${L.phoneMin} hingga ${L.phoneMax} karakter.`;
  }
  if (practiceArea.length < L.practiceAreaMin || practiceArea.length > L.practiceAreaMax) {
    return 'Pilih bidang layanan hukum yang sesuai.';
  }
  if (message.length < L.messageMin || message.length > L.messageMax) {
    return `Ringkasan permasalahan harus antara ${L.messageMin} hingga ${L.messageMax} karakter.`;
  }
  return null;
}

export function formatIndonesianDate(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return 'Baru saja';
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return 'Baru saja';
  }
}
