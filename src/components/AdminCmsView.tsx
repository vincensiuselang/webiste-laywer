import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  ImagePlus,
  Lock,
  LogOut,
  MessageSquare,
  MonitorPlay,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { LAWYERS } from '../data/firmData';
import { useFirebase } from '../context/FirebaseContext';
import { getVideoEmbedInfo } from '../lib/videoEmbed';
import { compressImageToDataUrl } from '../lib/imageCompression';
import {
  BLUEPRINT_LIMITS,
  estimateReadingTimeMinutes,
  formatIndonesianDate,
  generateSlug,
  validateArticleInput,
} from '../lib/validation';
import {
  createArticle,
  deleteArticle,
  deleteConsultation,
  seedStarterArticlesToFirestore,
  toggleArticleStatus,
  updateArticle,
  updateConsultationStatus,
} from '../services/legalService';
import {
  ARTICLE_CATEGORIES,
  Article,
  ArticleCategory,
  ArticleInput,
  ArticleStatus,
  Consultation,
  COVER_PRESETS,
  CoverPreset,
} from '../types/legal';
import { ArticleCoverVisual } from './ArticleCoverVisual';

interface AdminCmsViewProps {
  initialEditingArticle: Article | null;
  onClearInitialEdit: () => void;
  onBackToSite: () => void;
  onPreviewArticle: (article: Article) => void;
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

const COVER_LABELS: Record<CoverPreset, string> = {
  'editorial-desk': 'Meja Dokumen & Buku Hukum',
  chambers: 'Ruang Rapat Firma Hukum',
  'navy-seal': 'Kartu Tipografi Navy Klasik',
  'ivory-brief': 'Kartu Tipografi Gading',
  'custom-upload': 'Unggah Gambar Sendiri',
};

function createEmptyForm(): ArticleInput {
  const defaultLawyer = LAWYERS[0];
  return {
    title: '',
    slug: '',
    category: ARTICLE_CATEGORIES[0],
    excerpt: '',
    content: '',
    authorName: defaultLawyer.name,
    authorRole: defaultLawyer.role,
    coverPreset: 'editorial-desk',
    coverImageUrl: '',
    readingTimeMinutes: 4,
    status: 'published',
    videoUrl: '',
  };
}

export function AdminCmsView({
  initialEditingArticle,
  onClearInitialEdit,
  onBackToSite,
  onPreviewArticle,
  onNotify,
}: AdminCmsViewProps) {
  const {
    user,
    isAdmin,
    adminChecking,
    authError,
    authSubmitting,
    firestoreArticles,
    articlesLoading,
    consultations,
    consultationsLoading,
    signInWithEmail,
    signOutUser,
    sendVerificationEmail,
  } = useFirebase();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [sendingVerification, setSendingVerification] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword) return;
    void signInWithEmail(loginEmail, loginPassword);
  };

  const handleResendVerification = async () => {
    setSendingVerification(true);
    const sent = await sendVerificationEmail();
    setSendingVerification(false);
    setVerificationSent(sent);
  };

  const [activeTab, setActiveTab] = useState<'articles' | 'consultations'>('articles');
  const [editorMode, setEditorMode] = useState<'list' | 'form'>('list');
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [formState, setFormState] = useState<ArticleInput>(createEmptyForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [previewTab, setPreviewTab] = useState<'write' | 'preview'>('write');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ArticleStatus>('all');
  const [seeding, setSeeding] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const [deleteConsultTarget, setDeleteConsultTarget] =
    useState<Consultation | null>(null);

  const [uploadingCover, setUploadingCover] = useState(false);
  const coverFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialEditingArticle && !initialEditingArticle.isSeedFallback) {
      setActiveTab('articles');
      setEditorMode('form');
      setEditingArticleId(initialEditingArticle.id);
      setFormState({
        title: initialEditingArticle.title,
        slug: initialEditingArticle.slug,
        category: initialEditingArticle.category,
        excerpt: initialEditingArticle.excerpt,
        content: initialEditingArticle.content,
        authorName: initialEditingArticle.authorName,
        authorRole: initialEditingArticle.authorRole,
        coverPreset: initialEditingArticle.coverPreset,
        coverImageUrl: initialEditingArticle.coverImageUrl || '',
        readingTimeMinutes: initialEditingArticle.readingTimeMinutes,
        status: initialEditingArticle.status,
        videoUrl: initialEditingArticle.videoUrl || '',
      });
      setSlugTouched(true);
      setFormError(null);
      onClearInitialEdit();
    }
  }, [initialEditingArticle, onClearInitialEdit]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return firestoreArticles.filter((article) => {
      const matchStatus =
        statusFilter === 'all' || article.status === statusFilter;
      const matchQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.authorName.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [firestoreArticles, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const publishedCount = firestoreArticles.filter(
      (a) => a.status === 'published'
    ).length;
    const draftCount = firestoreArticles.filter(
      (a) => a.status === 'draft'
    ).length;
    const newConsults = consultations.filter((c) => c.status === 'new').length;
    return {
      total: firestoreArticles.length,
      published: publishedCount,
      draft: draftCount,
      newConsults,
    };
  }, [firestoreArticles, consultations]);

  const startCreate = () => {
    setEditingArticleId(null);
    setFormState(createEmptyForm());
    setSlugTouched(false);
    setPreviewTab('write');
    setFormError(null);
    setEditorMode('form');
  };

  const startEdit = (article: Article) => {
    setEditingArticleId(article.id);
    setFormState({
      title: article.title,
      slug: article.slug,
      category: article.category,
      excerpt: article.excerpt,
      content: article.content,
      authorName: article.authorName,
      authorRole: article.authorRole,
      coverPreset: article.coverPreset,
      coverImageUrl: article.coverImageUrl || '',
      readingTimeMinutes: article.readingTimeMinutes,
      status: article.status,
      videoUrl: article.videoUrl || '',
    });
    setSlugTouched(true);
    setPreviewTab('write');
    setFormError(null);
    setEditorMode('form');
  };

  const handleCoverFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadingCover(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setFormState((prev) => ({
        ...prev,
        coverPreset: 'custom-upload',
        coverImageUrl: dataUrl,
      }));
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Gagal memproses gambar sampul.';
      onNotify(msg, 'error');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleRemoveCoverImage = () => {
    setFormState((prev) => ({
      ...prev,
      coverImageUrl: '',
      coverPreset: prev.coverPreset === 'custom-upload' ? 'editorial-desk' : prev.coverPreset,
    }));
  };

  const handleTitleChange = (val: string) => {
    setFormState((prev) => ({
      ...prev,
      title: val,
      slug: slugTouched ? prev.slug : generateSlug(val),
    }));
  };

  const handleContentChange = (val: string) => {
    setFormState((prev) => ({
      ...prev,
      content: val,
      readingTimeMinutes: estimateReadingTimeMinutes(val),
    }));
  };

  const handleAuthorSelect = (lawyerId: string) => {
    const found = LAWYERS.find((l) => l.id === lawyerId);
    if (found) {
      setFormState((prev) => ({
        ...prev,
        authorName: found.name,
        authorRole: found.role,
      }));
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const candidate: ArticleInput = {
      ...formState,
      slug: formState.slug.trim() || generateSlug(formState.title),
    };

    const err = validateArticleInput(candidate);
    if (err) {
      setFormError(err);
      return;
    }

    setSaving(true);
    try {
      if (editingArticleId) {
        await updateArticle(editingArticleId, candidate);
        onNotify('Perubahan artikel berhasil disimpan.', 'success');
      } else {
        await createArticle(candidate);
        onNotify(
          candidate.status === 'published'
            ? 'Artikel baru berhasil dibuat dan diterbitkan.'
            : 'Artikel baru berhasil disimpan sebagai draf.',
          'success'
        );
      }
      setEditorMode('list');
      setEditingArticleId(null);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Gagal menyimpan artikel.';
      setFormError(msg);
      onNotify(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (article: Article) => {
    const nextStatus: ArticleStatus =
      article.status === 'published' ? 'draft' : 'published';
    setTogglingId(article.id);
    try {
      await toggleArticleStatus(article, nextStatus);
      onNotify(
        nextStatus === 'published'
          ? 'Artikel berhasil ditampilkan ke halaman publik.'
          : 'Artikel berhasil disembunyikan dari halaman publik.',
        'success'
      );
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : 'Gagal memperbarui visibilitas artikel.',
        'error'
      );
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteArticle(deleteTarget.id);
      onNotify(`Artikel "${deleteTarget.title}" berhasil dihapus.`, 'success');
      setDeleteTarget(null);
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : 'Gagal menghapus artikel.',
        'error'
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleSeedArticles = async () => {
    setSeeding(true);
    try {
      const count = await seedStarterArticlesToFirestore();
      onNotify(
        `${count} artikel contoh berhasil diimpor ke database cloud.`,
        'success'
      );
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : 'Gagal mengimpor artikel contoh.',
        'error'
      );
    } finally {
      setSeeding(false);
    }
  };

  const handleConfirmDeleteConsult = async () => {
    if (!deleteConsultTarget) return;
    try {
      await deleteConsultation(deleteConsultTarget.id);
      onNotify('Pesan konsultasi berhasil dihapus.', 'success');
      setDeleteConsultTarget(null);
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : 'Gagal menghapus pesan.',
        'error'
      );
    }
  };

  if (!user) {
    return (
      <main className="min-h-[82vh] bg-[#FBF9F5] py-16 px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-white border border-[#E7E0D3] p-8 sm:p-10">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#4B5563] hover:text-[#163A5F] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Situs Utama
          </button>

          <div className="w-11 h-11 bg-[#163A5F] text-[#BBA06C] flex items-center justify-center mb-5">
            <Lock className="w-5 h-5" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold text-[#163A5F] mb-3">
            Portal Manajemen Artikel
          </h1>
          <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
            Masuk dengan akun admin terotorisasi untuk membuat, mengedit,
            menerbitkan, dan menghapus artikel hukum serta meninjau permintaan
            konsultasi klien.
          </p>

          {authError && (
            <div
              role="alert"
              className="mb-5 p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs"
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-login-email"
                className="block text-xs font-medium text-[#374151] mb-1.5"
              >
                Email
              </label>
              <input
                id="admin-login-email"
                type="email"
                autoComplete="username"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-white border border-[#D1D5DB] text-sm text-[#121A29] focus:outline-none focus:border-[#163A5F]"
                placeholder="admin@bungaransamosir.id"
              />
            </div>

            <div>
              <label
                htmlFor="admin-login-password"
                className="block text-xs font-medium text-[#374151] mb-1.5"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  id="admin-login-password"
                  type={showLoginPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 pr-10 bg-white border border-[#D1D5DB] text-sm text-[#121A29] focus:outline-none focus:border-[#163A5F]"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((prev) => !prev)}
                  aria-label={
                    showLoginPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
                  }
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-[#6B7280] hover:text-[#163A5F] cursor-pointer"
                >
                  {showLoginPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full py-3 px-5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {authSubmitting ? 'Memeriksa...' : 'Masuk'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  if (adminChecking) {
    return (
      <main className="min-h-[75vh] bg-[#FBF9F5] flex items-center justify-center px-6">
        <p className="text-sm text-[#4B5563]">
          Memverifikasi hak akses admin...
        </p>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="min-h-[82vh] bg-[#FBF9F5] py-16 px-6 flex items-center justify-center">
        <div className="max-w-lg w-full bg-white border border-[#E7E0D3] p-8 sm:p-10">
          <h1 className="text-2xl font-semibold text-[#163A5F] mb-3">
            Akses Admin Diperlukan
          </h1>
          <p className="text-sm text-[#4B5563] leading-relaxed mb-4">
            Anda saat ini masuk sebagai{' '}
            <span className="font-semibold text-[#163A5F]">{user.email}</span>,
            namun akun ini belum memiliki izin editor admin untuk membuat,
            mengedit, atau menghapus artikel di database firma.
          </p>

          {!user.emailVerified ? (
            <>
              <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                Email akun ini belum terverifikasi. Jika ini adalah akun admin
                utama firma, verifikasi email terlebih dahulu untuk
                mendapatkan akses — klik tombol di bawah untuk mengirim ulang
                email verifikasi, lalu periksa kotak masuk Anda.
              </p>

              {verificationSent && (
                <p className="text-xs text-[#166534] bg-[#F0FDF4] border border-[#BBF7D0] px-3 py-2 mb-4">
                  Email verifikasi telah dikirim. Setelah memverifikasi, keluar
                  lalu masuk kembali.
                </p>
              )}
              {authError && (
                <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] px-3 py-2 mb-4">
                  {authError}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 mb-3">
                <button
                  type="button"
                  onClick={() => void handleResendVerification()}
                  disabled={sendingVerification}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sendingVerification ? 'Mengirim...' : 'Kirim Ulang Email Verifikasi'}
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-[#6B7280] leading-relaxed mb-6">
              Silakan keluar dan masuk menggunakan akun admin utama firma atau
              kembali ke halaman publik untuk membaca artikel.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Keluar Akun
            </button>
            <button
              type="button"
              onClick={onBackToSite}
              className="px-4 py-2.5 bg-white border border-[#E7E0D3] text-sm font-medium text-[#374151] hover:border-[#9C8152] cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FBF9F5] py-10 md:py-14">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E7E0D3]">
          <div>
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#80673F] hover:text-[#163A5F] mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali ke Halaman Publik
            </button>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#163A5F]">
              Ruang Editorial &amp; Manajemen Artikel
            </h1>
            <p className="text-xs text-[#6B7280] mt-1">
              Masuk sebagai {user.displayName || user.email} ({user.email})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#E7E0D3] text-xs font-medium text-[#374151] hover:border-[#163A5F] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-[#E7E0D3] p-5">
            <p className="text-xs text-[#6B7280] mb-1">Total Artikel</p>
            <p className="font-editorial text-2xl font-semibold text-[#163A5F] tabular-nums">
              {stats.total}
            </p>
          </div>
          <div className="bg-white border border-[#E7E0D3] p-5">
            <p className="text-xs text-[#6B7280] mb-1">Ditampilkan (Publik)</p>
            <p className="font-editorial text-2xl font-semibold text-[#163A5F] tabular-nums">
              {stats.published}
            </p>
          </div>
          <div className="bg-white border border-[#E7E0D3] p-5">
            <p className="text-xs text-[#6B7280] mb-1">Disembunyikan</p>
            <p className="font-editorial text-2xl font-semibold text-[#163A5F] tabular-nums">
              {stats.draft}
            </p>
          </div>
          <div className="bg-white border border-[#E7E0D3] p-5">
            <p className="text-xs text-[#6B7280] mb-1">Konsultasi Baru</p>
            <p className="font-editorial text-2xl font-semibold text-[#80673F] tabular-nums">
              {stats.newConsults}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-8 border-b border-[#E7E0D3]">
          <button
            type="button"
            onClick={() => {
              setActiveTab('articles');
              setEditorMode('list');
            }}
            className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              activeTab === 'articles'
                ? 'border-[#163A5F] text-[#163A5F]'
                : 'border-transparent text-[#6B7280] hover:text-[#163A5F]'
            }`}
          >
            <FileText className="w-4 h-4" />
            Kelola Artikel ({stats.total})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('consultations')}
            className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              activeTab === 'consultations'
                ? 'border-[#163A5F] text-[#163A5F]'
                : 'border-transparent text-[#6B7280] hover:text-[#163A5F]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Konsultasi Masuk ({consultations.length})
          </button>
        </div>

        {activeTab === 'articles' && editorMode === 'list' && (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { key: 'all', label: 'Semua' },
                    { key: 'published', label: 'Ditampilkan' },
                    { key: 'draft', label: 'Disembunyikan' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setStatusFilter(item.key)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      statusFilter === item.key
                        ? 'bg-[#163A5F] text-white'
                        : 'bg-[#F4EFE6] text-[#374151] hover:text-[#163A5F]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}

                <div className="relative w-full sm:w-64 ml-0 sm:ml-2">
                  <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari artikel..."
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#E7E0D3] text-xs text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {firestoreArticles.length === 0 && (
                  <button
                    type="button"
                    disabled={seeding}
                    onClick={() => void handleSeedArticles()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#9C8152] text-[#163A5F] text-xs font-semibold hover:bg-[#F4EFE6] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Database className="w-4 h-4 text-[#80673F]" />
                    {seeding
                      ? 'Mengimpor...'
                      : 'Impor 5 Artikel Contoh ke Database'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={startCreate}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#163A5F] text-white text-xs sm:text-sm font-medium hover:bg-[#204D7D] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Buat Artikel Baru
                </button>
              </div>
            </div>

            {articlesLoading ? (
              <div className="bg-white border border-[#E7E0D3] p-8 text-sm text-[#6B7280]">
                Memuat daftar artikel dari database cloud...
              </div>
            ) : firestoreArticles.length === 0 ? (
              <div className="bg-white border border-[#E7E0D3] p-10 text-center">
                <h2 className="text-xl font-semibold text-[#163A5F] mb-2">
                  Belum Ada Artikel di Database Cloud
                </h2>
                <p className="text-sm text-[#4B5563] max-w-lg mx-auto mb-6">
                  Anda dapat langsung membuat artikel hukum baru atau mengimpor 5
                  artikel contoh awal ke database cloud agar dapat
                  disembunyikan, ditampilkan, diedit, maupun dihapus.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={startCreate}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Buat Artikel Pertama
                  </button>
                  <button
                    type="button"
                    disabled={seeding}
                    onClick={() => void handleSeedArticles()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#9C8152] text-[#163A5F] text-sm font-medium hover:bg-[#F4EFE6] cursor-pointer"
                  >
                    <Database className="w-4 h-4 text-[#80673F]" />
                    {seeding ? 'Mengimpor...' : 'Impor 5 Artikel Contoh'}
                  </button>
                </div>
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="bg-white border border-[#E7E0D3] p-10 text-center">
                <h2 className="text-xl font-semibold text-[#163A5F] mb-2">
                  Tidak Ada Artikel yang Cocok
                </h2>
                <p className="text-sm text-[#4B5563] max-w-md mx-auto mb-6">
                  Belum ada artikel pada filter visibilitas atau kata kunci
                  pencarian yang Anda pilih.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('all');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] cursor-pointer"
                >
                  Tampilkan Semua Artikel
                </button>
              </div>
            ) : (
              <div className="bg-white border border-[#E7E0D3] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E7E0D3] bg-[#F4EFE6]/60 text-xs font-semibold text-[#374151]">
                      <th className="py-3.5 px-5">Judul Artikel</th>
                      <th className="py-3.5 px-4">Kategori &amp; Penulis</th>
                      <th className="py-3.5 px-4">Visibilitas</th>
                      <th className="py-3.5 px-4">Diperbarui</th>
                      <th className="py-3.5 px-5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E0D3] text-sm">
                    {filteredArticles.map((article) => (
                      <tr
                        key={article.id}
                        className="hover:bg-[#FBF9F5] transition-colors"
                      >
                        <td className="py-4 px-5 max-w-md">
                          <p className="font-semibold text-[#163A5F] leading-snug mb-1 break-words">
                            {article.title}
                          </p>
                          <p className="text-xs text-[#6B7280] font-mono truncate max-w-xs">
                            /{article.slug}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <p className="text-xs font-medium text-[#80673F]">
                            {article.category}
                          </p>
                          <p className="text-xs text-[#4B5563] mt-0.5">
                            {article.authorName}
                          </p>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          {article.status === 'published' ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Ditampilkan
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
                              <EyeOff className="w-3.5 h-3.5" />
                              Disembunyikan
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-xs text-[#6B7280] whitespace-nowrap tabular-nums">
                          {formatIndonesianDate(article.updatedAt)}
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onPreviewArticle(article)}
                              title="Baca pratinjau artikel"
                              className="px-2.5 py-1.5 text-xs font-medium text-[#4B5563] hover:text-[#163A5F] hover:bg-[#F4EFE6] transition-colors cursor-pointer"
                            >
                              Pratinjau
                            </button>
                            <button
                              type="button"
                              disabled={togglingId === article.id}
                              onClick={() => void handleToggleStatus(article)}
                              title={
                                article.status === 'published'
                                  ? 'Sembunyikan artikel dari publik'
                                  : 'Tampilkan artikel ke publik'
                              }
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border transition-colors disabled:opacity-60 cursor-pointer ${
                                article.status === 'published'
                                  ? 'border-[#E7E0D3] text-[#374151] hover:border-[#B45309] hover:text-[#B45309]'
                                  : 'border-[#15803D]/30 bg-[#ECFDF5] text-[#15803D] hover:bg-[#D1FAE5]'
                              }`}
                            >
                              {article.status === 'published' ? (
                                <>
                                  <EyeOff className="w-3.5 h-3.5" />
                                  Sembunyikan
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3.5 h-3.5" />
                                  Tampilkan
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => startEdit(article)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-[#F4EFE6] text-[#163A5F] hover:bg-[#E7E0D3] transition-colors cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(article)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#991B1B] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'articles' && editorMode === 'form' && (
          <form
            onSubmit={handleSaveArticle}
            noValidate
            className="bg-white border border-[#E7E0D3] p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E7E0D3]">
              <div>
                <h2 className="text-2xl font-semibold text-[#163A5F]">
                  {editingArticleId ? 'Edit Artikel Hukum' : 'Buat Artikel Baru'}
                </h2>
                <p className="text-xs text-[#6B7280] mt-1">
                  Lengkapi seluruh kolom di bawah sebelum menyimpan atau
                  menerbitkan artikel.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditorMode('list');
                  setEditingArticleId(null);
                }}
                className="px-4 py-2 text-xs font-medium border border-[#E7E0D3] text-[#374151] hover:border-[#163A5F] cursor-pointer"
              >
                Batal &amp; Kembali
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="p-4 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm"
              >
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="art-title"
                      className="text-xs font-semibold text-[#163A5F]"
                    >
                      Judul Artikel
                    </label>
                    <span className="text-[11px] font-mono text-[#6B7280] tabular-nums">
                      {formState.title.length}/
                      {BLUEPRINT_LIMITS.article.titleMax}
                    </span>
                  </div>
                  <input
                    id="art-title"
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.article.titleMax}
                    value={formState.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Contoh: Strategi Mitigasi Sengketa Pemegang Saham di Indonesia"
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="art-slug"
                      className="text-xs font-semibold text-[#163A5F]"
                    >
                      Slug URL (huruf kecil &amp; tanda hubung)
                    </label>
                    <span className="text-[11px] font-mono text-[#6B7280] tabular-nums">
                      {formState.slug.length}/{BLUEPRINT_LIMITS.article.slugMax}
                    </span>
                  </div>
                  <input
                    id="art-slug"
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.article.slugMax}
                    value={formState.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setFormState((prev) => ({
                        ...prev,
                        slug: generateSlug(e.target.value),
                      }));
                    }}
                    placeholder="strategi-mitigasi-sengketa-pemegang-saham"
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E7E0D3] font-mono text-xs text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="art-excerpt"
                      className="text-xs font-semibold text-[#163A5F]"
                    >
                      Ringkasan Singkat (Tampil di Daftar Artikel)
                    </label>
                    <span className="text-[11px] font-mono text-[#6B7280] tabular-nums">
                      {formState.excerpt.length}/
                      {BLUEPRINT_LIMITS.article.excerptMax}
                    </span>
                  </div>
                  <textarea
                    id="art-excerpt"
                    rows={2}
                    required
                    maxLength={BLUEPRINT_LIMITS.article.excerptMax}
                    value={formState.excerpt}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        excerpt: e.target.value,
                      }))
                    }
                    placeholder="Tuliskan intisari artikel dalam 1–2 kalimat padat..."
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewTab('write')}
                        className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          previewTab === 'write'
                            ? 'bg-[#163A5F] text-white'
                            : 'bg-[#F4EFE6] text-[#374151]'
                        }`}
                      >
                        Tulis Konten
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewTab('preview')}
                        className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          previewTab === 'preview'
                            ? 'bg-[#163A5F] text-white'
                            : 'bg-[#F4EFE6] text-[#374151]'
                        }`}
                      >
                        Pratinjau Baca
                      </button>
                    </div>
                    <span className="text-[11px] font-mono text-[#6B7280] tabular-nums">
                      {formState.content.length}/
                      {BLUEPRINT_LIMITS.article.contentMax} · Est.{' '}
                      {formState.readingTimeMinutes} mnt
                    </span>
                  </div>

                  {previewTab === 'write' ? (
                    <textarea
                      id="art-content"
                      rows={15}
                      required
                      maxLength={BLUEPRINT_LIMITS.article.contentMax}
                      value={formState.content}
                      onChange={(e) => handleContentChange(e.target.value)}
                      placeholder="Tuliskan isi lengkap artikel hukum Anda di sini. Pisahkan antar paragraf dengan baris kosong, dan awali subjudul dengan ## atau baris pendek..."
                      className="w-full px-4 py-3 bg-[#FBF9F5] border border-[#E7E0D3] text-sm text-[#121A29] leading-relaxed focus:outline-none focus:border-[#9C8152]"
                    />
                  ) : (
                    <div className="min-h-[340px] max-h-[480px] overflow-y-auto p-6 bg-[#FBF9F5] border border-[#E7E0D3] space-y-4 text-sm text-[#1F2937] leading-relaxed">
                      {formState.content.trim() ? (
                        formState.content
                          .split(/\n\s*\n/)
                          .filter(Boolean)
                          .map((p, idx) => (
                            <p key={idx}>
                              {p.startsWith('## ') ? (
                                <strong className="font-editorial text-lg text-[#163A5F] block">
                                  {p.replace(/^##\s+/, '')}
                                </strong>
                              ) : (
                                p
                              )}
                            </p>
                          ))
                      ) : (
                        <p className="text-[#9CA3AF]">
                          Belum ada konten untuk dipratinjau.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="bg-[#FBF9F5] border border-[#E7E0D3] p-5 space-y-4">
                  <div>
                    <label
                      htmlFor="art-status"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Visibilitas Artikel
                    </label>
                    <select
                      id="art-status"
                      value={formState.status}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          status: e.target.value as ArticleStatus,
                        }))
                      }
                      className="w-full px-3 py-2 bg-white border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    >
                      <option value="published">
                        Tampilkan ke Publik (Published)
                      </option>
                      <option value="draft">
                        Sembunyikan dari Publik (Draf)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="art-category"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Kategori Hukum
                    </label>
                    <select
                      id="art-category"
                      value={formState.category}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          category: e.target.value as ArticleCategory,
                        }))
                      }
                      className="w-full px-3 py-2 bg-white border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    >
                      {ARTICLE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="art-author-preset"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Pilih Penulis dari Tim Advokat
                    </label>
                    <select
                      id="art-author-preset"
                      value={
                        LAWYERS.find((l) => l.name === formState.authorName)
                          ?.id || ''
                      }
                      onChange={(e) => handleAuthorSelect(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    >
                      <option value="">-- Sesuaikan Manual --</option>
                      {LAWYERS.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="art-author-name"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Nama Penulis
                    </label>
                    <input
                      id="art-author-name"
                      type="text"
                      required
                      maxLength={BLUEPRINT_LIMITS.article.authorNameMax}
                      value={formState.authorName}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          authorName: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 bg-white border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="art-author-role"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Jabatan Penulis
                    </label>
                    <input
                      id="art-author-role"
                      type="text"
                      required
                      maxLength={BLUEPRINT_LIMITS.article.authorRoleMax}
                      value={formState.authorRole}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          authorRole: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 bg-white border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="art-cover"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Gaya Sampul Editorial
                    </label>
                    <select
                      id="art-cover"
                      value={formState.coverPreset}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          coverPreset: e.target.value as CoverPreset,
                        }))
                      }
                      className="w-full px-3 py-2 bg-white border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152] mb-3"
                    >
                      {COVER_PRESETS.map((preset) => (
                        <option key={preset} value={preset}>
                          {COVER_LABELS[preset]}
                        </option>
                      ))}
                    </select>

                    {formState.coverPreset === 'custom-upload' && (
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <input
                          ref={coverFileInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleCoverFileChange}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => coverFileInputRef.current?.click()}
                          disabled={uploadingCover}
                          className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-[#E7E0D3] text-xs font-medium text-[#374151] hover:border-[#9C8152] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          <ImagePlus className="w-4 h-4" />
                          {uploadingCover
                            ? 'Memproses...'
                            : formState.coverImageUrl
                              ? 'Ganti Gambar'
                              : 'Unggah Gambar'}
                        </button>
                        {formState.coverImageUrl && (
                          <button
                            type="button"
                            onClick={handleRemoveCoverImage}
                            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-[#E7E0D3] text-xs font-medium text-[#B91C1C] hover:border-[#B91C1C] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            Hapus
                          </button>
                        )}
                        <span className="text-[11px] text-[#6B7280] basis-full">
                          JPG, PNG, atau WEBP. Otomatis dikompres & disimpan
                          langsung di database (tanpa perlu Cloud Storage).
                        </span>
                      </div>
                    )}

                    <div className="border border-[#E7E0D3]">
                      <ArticleCoverVisual
                        preset={formState.coverPreset}
                        category={formState.category}
                        title={
                          formState.title || 'Pratinjau Judul Artikel Hukum'
                        }
                        coverImageUrl={formState.coverImageUrl}
                        className="aspect-[16/10]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="art-video-url"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      <MonitorPlay className="w-3.5 h-3.5" />
                      Link Video (Opsional)
                    </label>
                    <input
                      id="art-video-url"
                      type="url"
                      value={formState.videoUrl ?? ''}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          videoUrl: e.target.value,
                        }))
                      }
                      placeholder="Tempel link Instagram Reels, TikTok, YouTube, atau file .mp4"
                      className="w-full px-3 py-2 bg-white border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    />
                    {formState.videoUrl?.trim() ? (
                      (() => {
                        const info = getVideoEmbedInfo(formState.videoUrl ?? '');
                        if (!info) {
                          return (
                            <p className="mt-1.5 text-[11px] text-[#B91C1C]">
                              Link belum valid. Pastikan diawali https://
                            </p>
                          );
                        }
                        const orientationLabel =
                          info.orientation === 'vertical'
                            ? 'Vertikal (frame 9:16, pas untuk Reels/TikTok/Shorts)'
                            : 'Horizontal (frame 16:9, video biasa)';
                        return (
                          <p className="mt-1.5 text-[11px] text-[#6B7280]">
                            Terdeteksi: {orientationLabel}
                          </p>
                        );
                      })()
                    ) : (
                      <p className="mt-1.5 text-[11px] text-[#6B7280]">
                        Frame video akan menyesuaikan otomatis: vertikal untuk
                        Reels/TikTok/Shorts, horizontal untuk video biasa.
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-3 px-5 bg-[#163A5F] text-white text-sm font-semibold hover:bg-[#204D7D] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {saving
                    ? 'Menyimpan ke Database...'
                    : editingArticleId
                    ? 'Simpan Perubahan Artikel'
                    : formState.status === 'published'
                    ? 'Simpan & Tampilkan Artikel'
                    : 'Simpan & Sembunyikan (Draf)'}
                </button>
              </div>
            </div>
          </form>
        )}

        {activeTab === 'consultations' && (
          <div className="space-y-4">
            {consultationsLoading ? (
              <div className="bg-white border border-[#E7E0D3] p-8 text-sm text-[#6B7280]">
                Memuat daftar permintaan konsultasi...
              </div>
            ) : consultations.length === 0 ? (
              <div className="bg-white border border-[#E7E0D3] p-10 text-center">
                <h2 className="text-xl font-semibold text-[#163A5F] mb-2">
                  Belum Ada Permintaan Konsultasi
                </h2>
                <p className="text-sm text-[#4B5563]">
                  Pesan yang dikirim calon klien melalui formulir konsultasi
                  akan tampil di sini.
                </p>
              </div>
            ) : (
              consultations.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E7E0D3] p-6 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] tabular-nums">
                      <span
                        className={`font-semibold ${
                          item.status === 'new'
                            ? 'text-[#80673F]'
                            : 'text-[#15803D]'
                        }`}
                      >
                        {item.status === 'new' ? 'Baru' : 'Sudah Ditinjau'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.practiceArea}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatIndonesianDate(item.createdAt)}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#163A5F]">
                      {item.fullName}
                    </h3>

                    <p className="text-xs text-[#4B5563] tabular-nums">
                      {item.email} · {item.phone}
                    </p>

                    <p className="text-sm text-[#1F2937] leading-relaxed pt-1">
                      {item.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await updateConsultationStatus(
                            item.id,
                            item.status === 'new' ? 'reviewed' : 'new'
                          );
                          onNotify('Status konsultasi diperbarui.', 'success');
                        } catch (error) {
                          onNotify(
                            error instanceof Error
                              ? error.message
                              : 'Gagal memperbarui status konsultasi.',
                            'error'
                          );
                        }
                      }}
                      className="px-3.5 py-2 text-xs font-medium border border-[#E7E0D3] text-[#163A5F] hover:border-[#9C8152] cursor-pointer"
                    >
                      {item.status === 'new'
                        ? 'Tandai Sudah Ditinjau'
                        : 'Tandai Baru'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteConsultTarget(item)}
                      className="p-2 text-[#991B1B] hover:bg-[#FEF2F2] cursor-pointer"
                      aria-label="Hapus konsultasi"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
          className="fixed inset-0 z-50 bg-[#0B2238]/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E7E0D3] max-w-md w-full p-7 shadow-xl">
            <h3
              id="confirm-delete-title"
              className="text-xl font-semibold text-[#163A5F] mb-3"
            >
              Hapus Artikel Permanen?
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
              Apakah Anda yakin ingin menghapus artikel{' '}
              <span className="font-semibold text-[#163A5F]">
                &ldquo;{deleteTarget.title}&rdquo;
              </span>
              ? Tindakan ini akan menghapus data dari database cloud dan tidak
              dapat dikembalikan.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium border border-[#E7E0D3] text-[#374151] hover:border-[#163A5F] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => void handleConfirmDelete()}
                className="px-4 py-2 text-sm font-medium bg-[#991B1B] text-white hover:bg-[#7F1D1D] disabled:opacity-60 cursor-pointer"
              >
                {deleting ? 'Menghapus...' : 'Ya, Hapus Artikel'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteConsultTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0B2238]/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E7E0D3] max-w-md w-full p-7 shadow-xl">
            <h3 className="text-xl font-semibold text-[#163A5F] mb-3">
              Hapus Pesan Konsultasi?
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
              Hapus catatan konsultasi dari{' '}
              <span className="font-semibold text-[#163A5F]">
                {deleteConsultTarget.fullName}
              </span>
              ?
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteConsultTarget(null)}
                className="px-4 py-2 text-sm font-medium border border-[#E7E0D3] text-[#374151] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmDeleteConsult()}
                className="px-4 py-2 text-sm font-medium bg-[#991B1B] text-white hover:bg-[#7F1D1D] cursor-pointer"
              >
                Hapus Pesan
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
