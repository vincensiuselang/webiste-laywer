import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { AdminCmsView } from './components/AdminCmsView';
import { ArticleReaderView } from './components/ArticleReaderView';
import { ArticlesPage } from './components/ArticlesPage';
import { ContactPage } from './components/ContactPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppRoute, Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { LawyersPage } from './components/LawyersPage';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { PracticeAreasPage } from './components/PracticeAreasPage';
import { WhatsAppFloatButton } from './components/WhatsAppFloatButton';
import { FirebaseProvider, useFirebase } from './context/FirebaseContext';
import { OFFICES, PRACTICE_AREAS } from './data/firmData';
import { initAnalytics, trackPageView } from './lib/analytics';
import { Article, ArticleCategory } from './types/legal';

interface ToastState {
  id: number;
  message: string;
  type: 'success' | 'error';
}

interface SeoPayload {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  robots?: 'index, follow' | 'noindex, nofollow';
  jsonLd?: Record<string, unknown>;
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data: Record<string, unknown>): void {
  const scriptId = 'dharma-rekan-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function updateDynamicSeoMetadata({
  title,
  description,
  path,
  ogType = 'website',
  robots = 'index, follow',
  jsonLd,
}: SeoPayload): void {
  const canonicalUrl = `${window.location.origin}${path === '/' ? '/' : path}`;
  const cleanDescription = description.trim().slice(0, 160);

  document.title = title;
  upsertMetaTag('name', 'description', cleanDescription);
  upsertMetaTag('name', 'robots', robots);
  upsertMetaTag('property', 'og:type', ogType);
  upsertMetaTag('property', 'og:site_name', 'Bungaran Samosir');
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', cleanDescription);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', cleanDescription);
  upsertCanonicalLink(canonicalUrl);

  upsertJsonLd(
    jsonLd ?? {
      '@context': 'https://schema.org',
      '@type': 'LegalService',
      name: 'Bungaran Samosir Advocates',
      description: cleanDescription,
      url: canonicalUrl,
      telephone: OFFICES[0].phone,
      email: OFFICES[0].email,
      areaServed: ['Jakarta', 'Makassar', 'Bali', 'Indonesia'],
      address: OFFICES.map((office) => ({
        '@type': 'PostalAddress',
        streetAddress: office.address,
        addressLocality: office.city,
        addressCountry: 'ID',
      })),
    }
  );
}

function LawFirmShell() {
  const { articles, isAdmin } = useFirebase();
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedPracticeId, setSelectedPracticeId] = useState<string>(
    PRACTICE_AREAS[0].id
  );
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | 'Semua'>(
    'Semua'
  );
  const [prefilledPracticeArea, setPrefilledPracticeArea] = useState<
    string | undefined
  >(undefined);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setGmpQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(currentPath);
  }, [currentPath]);

  const navigate = useCallback((targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (normalizePath(window.location.pathname) !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showNotification = useCallback(
    (message: string, type: 'success' | 'error' = 'success') => {
      const id = Date.now();
      setToast({ id, message, type });
      setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 4000);
    },
    []
  );

  const handleOpenArticle = useCallback(
    (article: Article) => {
      navigate(`/artikel/${article.slug}`);
    },
    [navigate]
  );

  const handleEditInAdmin = useCallback(
    (article: Article) => {
      setEditingArticle(article);
      navigate('/admin');
    },
    [navigate]
  );

  const handleSelectPracticeFromHome = useCallback(
    (practiceId: string) => {
      setSelectedPracticeId(practiceId);
      navigate('/layanan');
    },
    [navigate]
  );

  const handleFilterArticlesFromPractice = useCallback(
    (category: ArticleCategory) => {
      setActiveCategory(category);
      navigate('/artikel');
    },
    [navigate]
  );

  const handleConsultWithTopic = useCallback(
    (topic: string) => {
      setPrefilledPracticeArea(topic);
      navigate('/kontak');
    },
    [navigate]
  );

  const activeArticleFromSlug = useMemo(() => {
    if (!currentPath.startsWith('/artikel/')) return null;
    const slug = currentPath.replace('/artikel/', '').trim();
    return articles.find((a) => a.slug === slug) ?? null;
  }, [currentPath, articles]);

  useEffect(() => {
    if (currentPath === '/tentang') {
      updateDynamicSeoMetadata({
        title: 'Tentang Kami | Bungaran Samosir',
        description:
          'Kenali filosofi, nilai, dan rekam jejak Bungaran Samosir dalam menangani perkara litigasi, arbitrase, dan penasihatan korporasi di Indonesia.',
        path: '/tentang',
      });
      return;
    }

    if (currentPath === '/layanan') {
      const activePractice = PRACTICE_AREAS.find(
        (area) => area.id === selectedPracticeId
      );
      updateDynamicSeoMetadata({
        title: activePractice
          ? `${activePractice.title} — Layanan Hukum | Bungaran Samosir`
          : 'Layanan Hukum Korporasi & Litigasi | Bungaran Samosir',
        description: activePractice
          ? activePractice.summary
          : 'Enam pilar layanan hukum utama: litigasi komersial, arbitrase, korporasi & investasi, ketenagakerjaan, pertanahan, dan hukum siber.',
        path: '/layanan',
      });
      return;
    }

    if (currentPath === '/pengacara') {
      updateDynamicSeoMetadata({
        title: 'Tim Pengacara & Partner Advokat | Bungaran Samosir',
        description:
          'Kenali jajaran partner dan advokat berlisensi PERADI di Bungaran Samosir yang berpengalaman menangani perkara korporasi, litigasi, dan arbitrase.',
        path: '/pengacara',
      });
      return;
    }

    if (currentPath === '/artikel') {
      updateDynamicSeoMetadata({
        title:
          activeCategory === 'Semua'
            ? 'Artikel & Wawasan Hukum Terkini | Bungaran Samosir'
            : `Artikel ${activeCategory} | Bungaran Samosir`,
        description:
          'Kumpulan analisis hukum aktual seputar korporasi, litigasi, arbitrase, ketenagakerjaan, properti, dan pelindungan data pribadi di Indonesia.',
        path: '/artikel',
      });
      return;
    }

    if (currentPath.startsWith('/artikel/')) {
      if (activeArticleFromSlug) {
        updateDynamicSeoMetadata({
          title: `${activeArticleFromSlug.title} | Bungaran Samosir`,
          description: activeArticleFromSlug.excerpt,
          path: currentPath,
          ogType: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: activeArticleFromSlug.title,
            description: activeArticleFromSlug.excerpt,
            inLanguage: 'id-ID',
            datePublished: activeArticleFromSlug.createdAt,
            dateModified: activeArticleFromSlug.updatedAt,
            author: {
              '@type': 'Person',
              name: activeArticleFromSlug.authorName,
              jobTitle: activeArticleFromSlug.authorRole,
            },
            publisher: {
              '@type': 'LegalService',
              name: 'Bungaran Samosir Advocates',
            },
          },
        });
      } else {
        updateDynamicSeoMetadata({
          title: 'Artikel Tidak Ditemukan | Bungaran Samosir',
          description:
            'Artikel hukum yang Anda cari tidak tersedia atau telah dipindahkan dari indeks publikasi Bungaran Samosir.',
          path: currentPath,
          robots: 'noindex, nofollow',
        });
      }
      return;
    }

    if (currentPath === '/kontak') {
      updateDynamicSeoMetadata({
        title: 'Kontak & Jadwalkan Konsultasi Hukum | Bungaran Samosir',
        description:
          'Hubungi kantor perwakilan Bungaran Samosir di Jakarta, Makassar, dan Bali untuk menjadwalkan konsultasi hukum bersama tim advokat kami.',
        path: '/kontak',
      });
      return;
    }

    if (currentPath === '/admin') {
      updateDynamicSeoMetadata({
        title: 'Portal Editorial & Manajemen Artikel | Bungaran Samosir',
        description:
          'Panel manajemen artikel hukum dan tinjauan konsultasi klien internal firma hukum Bungaran Samosir.',
        path: '/admin',
        robots: 'noindex, nofollow',
      });
      return;
    }

    if (currentPath === '/') {
      updateDynamicSeoMetadata({
        title: 'Bungaran Samosir — Firma Hukum & Konsultan Legal Indonesia',
        description:
          'Firma hukum Bungaran Samosir melayani litigasi, arbitrase, hukum korporasi, dan penasihatan bisnis terpercaya di Jakarta, Makassar, dan Bali.',
        path: '/',
      });
      return;
    }

    updateDynamicSeoMetadata({
      title: 'Halaman Tidak Ditemukan | Bungaran Samosir',
      description:
        'Halaman yang Anda cari tidak tersedia. Kembali ke beranda Bungaran Samosir atau hubungi tim kami untuk bantuan lebih lanjut.',
      path: currentPath,
      robots: 'noindex, nofollow',
    });
  }, [currentPath, activeArticleFromSlug, activeCategory, selectedPracticeId]);

  const renderPage = () => {
    if (currentPath === '/tentang') {
      return (
        <AboutPage
          onNavigateHome={() => navigate('/')}
          onConsultClick={() => navigate('/kontak')}
        />
      );
    }

    if (currentPath === '/layanan') {
      return (
        <PracticeAreasPage
          selectedPracticeId={selectedPracticeId}
          onSelectPracticeId={setSelectedPracticeId}
          onNavigateHome={() => navigate('/')}
          onFilterArticlesByCategory={handleFilterArticlesFromPractice}
          onOpenArticle={handleOpenArticle}
          onRequestConsultation={handleConsultWithTopic}
        />
      );
    }

    if (currentPath === '/pengacara') {
      return (
        <LawyersPage
          onNavigateHome={() => navigate('/')}
          onConsultWithSpecialty={handleConsultWithTopic}
        />
      );
    }

    if (currentPath === '/artikel') {
      return (
        <ArticlesPage
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onNavigateHome={() => navigate('/')}
          onSelectArticle={handleOpenArticle}
        />
      );
    }

    if (currentPath.startsWith('/artikel/')) {
      if (activeArticleFromSlug) {
        return (
          <ArticleReaderView
            article={activeArticleFromSlug}
            allArticles={articles}
            isAdmin={isAdmin}
            onBack={() => navigate('/artikel')}
            onSelectArticle={handleOpenArticle}
            onEditInAdmin={handleEditInAdmin}
            onConsultClick={() => navigate('/kontak')}
          />
        );
      }

      return (
        <main className="flex-1 bg-[#FBF9F5] py-20 px-6">
          <div className="max-w-lg mx-auto bg-white border border-[#E7E0D3] p-8 text-center">
            <h1 className="text-2xl font-semibold text-[#163A5F] mb-3">
              Artikel Tidak Ditemukan
            </h1>
            <p className="text-sm text-[#4B5563] mb-6">
              Artikel yang Anda cari mungkin telah dipindahkan atau dihapus.
            </p>
            <button
              type="button"
              onClick={() => navigate('/artikel')}
              className="px-5 py-2.5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] cursor-pointer"
            >
              Kembali ke Indeks Artikel
            </button>
          </div>
        </main>
      );
    }

    if (currentPath === '/kontak') {
      return (
        <ContactPage
          prefilledPracticeArea={prefilledPracticeArea}
          onNavigateHome={() => navigate('/')}
        />
      );
    }

    if (currentPath === '/admin') {
      return (
        <AdminCmsView
          initialEditingArticle={editingArticle}
          onClearInitialEdit={() => setEditingArticle(null)}
          onBackToSite={() => navigate('/')}
          onPreviewArticle={handleOpenArticle}
          onNotify={showNotification}
        />
      );
    }

    if (currentPath === '/') {
      return (
        <HomePage
          onNavigate={(r: AppRoute) => navigate(r)}
          onSelectPracticeArea={handleSelectPracticeFromHome}
          onSelectArticle={handleOpenArticle}
        />
      );
    }

    return (
      <NotFoundPage
        onNavigateHome={() => navigate('/')}
        onConsultClick={() => navigate('/kontak')}
      />
    );
  };

  const isHome = currentPath === '/';
  const isAdminRoute = currentPath === '/admin';

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#121A29]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        currentPath={currentPath}
        transparentOverHero={isHome}
        onNavigate={(r: AppRoute) => navigate(r)}
      />

      {renderPage()}

      {!isAdminRoute && <Footer onNavigate={(r: AppRoute) => navigate(r)} />}

      {!isAdminRoute && <WhatsAppFloatButton />}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 left-5 z-50 max-w-sm border px-4 py-3.5 shadow-lg flex items-start gap-3 ${
            toast.type === 'success'
              ? 'bg-[#163A5F] border-[#9C8152] text-white'
              : 'bg-[#991B1B] border-[#FECACA] text-white'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#BBA06C] shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-white shrink-0 mt-0.5" />
          )}
          <p className="text-xs sm:text-sm leading-snug flex-1">
            {toast.message}
          </p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Tutup notifikasi"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <FirebaseProvider>
          <LawFirmShell />
        </FirebaseProvider>
      </ErrorBoundary>
    </MotionConfig>
  );
}
