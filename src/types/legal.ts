export const ARTICLE_CATEGORIES = [
  'Korporasi & Investasi',
  'Litigasi & Pidana',
  'Arbitrase',
  'Ketenagakerjaan',
  'Pertanahan & Properti',
  'Hukum Siber & Data',
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export const COVER_PRESETS = [
  'editorial-desk',
  'navy-seal',
  'ivory-brief',
  'chambers',
  'custom-upload',
] as const;

export type CoverPreset = (typeof COVER_PRESETS)[number];

export type ArticleStatus = 'draft' | 'published';

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: ArticleCategory;
  excerpt: string;
  content: string;
  authorName: string;
  authorRole: string;
  coverPreset: CoverPreset;
  coverImageUrl: string;
  readingTimeMinutes: number;
  status: ArticleStatus;
  videoUrl?: string;
  authorUid: string;
  createdAt: string;
  updatedAt: string;
  isSeedFallback?: boolean;
}

export interface ArticleInput {
  title: string;
  slug: string;
  category: ArticleCategory;
  excerpt: string;
  content: string;
  authorName: string;
  authorRole: string;
  coverPreset: CoverPreset;
  coverImageUrl: string;
  readingTimeMinutes: number;
  status: ArticleStatus;
  videoUrl?: string;
}

export interface PracticeArea {
  number: string;
  id: string;
  title: string;
  categoryLink: ArticleCategory;
  summary: string;
  scope: string[];
  highlightMetric: string;
}

export interface LawyerProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  imagePath: string;
  barAdmission: string;
  education: string[];
  bio: string;
  languages: string;
  notableExperience: string[];
}

export interface OfficeLocation {
  city: string;
  label: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export type ConsultationStatus = 'new' | 'reviewed';

export interface Consultation {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  practiceArea: string;
  message: string;
  status: ConsultationStatus;
  createdAt: string;
}
