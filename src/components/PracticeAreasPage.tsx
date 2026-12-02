import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/firmData';
import { useFirebase } from '../context/FirebaseContext';
import { formatIndonesianDate } from '../lib/validation';
import { Article, ArticleCategory } from '../types/legal';
import { PageHeader } from './PageHeader';
import { Reveal } from './Reveal';

interface PracticeAreasPageProps {
  selectedPracticeId: string;
  onSelectPracticeId: (id: string) => void;
  onNavigateHome: () => void;
  onFilterArticlesByCategory: (category: ArticleCategory) => void;
  onOpenArticle: (article: Article) => void;
  onRequestConsultation: (practiceTitle: string) => void;
}

export function PracticeAreasPage({
  selectedPracticeId,
  onSelectPracticeId,
  onNavigateHome,
  onFilterArticlesByCategory,
  onOpenArticle,
  onRequestConsultation,
}: PracticeAreasPageProps) {
  const { articles } = useFirebase();

  const activeArea = useMemo(
    () =>
      PRACTICE_AREAS.find((a) => a.id === selectedPracticeId) ??
      PRACTICE_AREAS[0],
    [selectedPracticeId]
  );

  const relatedArticles = useMemo(() => {
    return articles
      .filter(
        (a) => a.status === 'published' && a.category === activeArea.categoryLink
      )
      .slice(0, 2);
  }, [articles, activeArea.categoryLink]);

  return (
    <main className="flex-1 bg-[#FBF9F5]">
      <PageHeader
        sectionLabel="Layanan Hukum"
        title="Bidang Praktik Hukum & Pendampingan Strategis"
        description="Enam pilar layanan hukum utama yang memadukan pengalaman litigasi intensif dengan penasihatan korporasi dan regulasi Indonesia."
        onNavigateHome={onNavigateHome}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-4 border-t border-[#E7E0D3]">
              {PRACTICE_AREAS.map((area) => {
                const isActive = area.id === activeArea.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => onSelectPracticeId(area.id)}
                    className={`w-full text-left py-4 px-4 border-b border-[#E7E0D3] flex items-start gap-4 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#163A5F] text-white'
                        : 'bg-transparent text-[#121A29] hover:bg-[#F4EFE6]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs pt-1 tabular-nums shrink-0 ${
                        isActive ? 'text-[#BBA06C]' : 'text-[#80673F]'
                      }`}
                    >
                      {area.number}
                    </span>
                    <div>
                      <p className="font-editorial text-lg font-medium leading-snug">
                        {area.title}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          isActive ? 'text-[#D1D5DB]' : 'text-[#6B7280]'
                        }`}
                      >
                        {area.categoryLink}
                      </p>
                    </div>
                  </button>
                );
              })}
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8">
              <motion.div
                key={activeArea.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-[#E7E0D3] p-8 sm:p-11"
              >
                <div className="pb-6 mb-8 border-b border-[#E7E0D3]">
                  <p className="font-mono text-xs text-[#80673F] tabular-nums mb-2">
                    {activeArea.number} · {activeArea.categoryLink}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-medium text-[#163A5F] mb-4">
                    {activeArea.title}
                  </h2>
                  <p className="text-base text-[#374151] leading-relaxed">
                    {activeArea.summary}
                  </p>
                </div>

                <div className="mb-8">
                  <h3 className="font-sans text-xs font-semibold tracking-wider text-[#163A5F] mb-4">
                    Ruang Lingkup Penanganan
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
                    {activeArea.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#9C8152] shrink-0 mt-1" />
                        <span className="text-sm text-[#1F2937] leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-5 border-y border-[#E7E0D3] mb-8">
                  <p className="text-xs font-medium text-[#80673F] mb-1">
                    Fokus Strategi Firma
                  </p>
                  <p className="text-sm text-[#163A5F] leading-relaxed">
                    {activeArea.highlightMetric}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onFilterArticlesByCategory(activeArea.categoryLink)
                    }
                    className="text-sm font-medium text-[#163A5F] border-b border-[#163A5F]/40 hover:border-[#9C8152] hover:text-[#80673F] pb-1 transition-colors cursor-pointer"
                  >
                    Lihat Artikel {activeArea.categoryLink}
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestConsultation(activeArea.title)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] transition-colors cursor-pointer"
                  >
                    Konsultasikan Bidang Ini
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {relatedArticles.length > 0 && (
                  <div className="mt-9 pt-7 border-t border-[#E7E0D3]">
                    <h3 className="font-sans text-xs font-semibold tracking-wider text-[#163A5F] mb-4">
                      Artikel Terkait
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {relatedArticles.map((art) => (
                        <button
                          key={art.id}
                          type="button"
                          onClick={() => onOpenArticle(art)}
                          className="group text-left py-2 border-b border-[#E7E0D3] hover:border-[#9C8152] transition-colors cursor-pointer"
                        >
                          <p className="text-xs text-[#6B7280] mb-1 tabular-nums">
                            {formatIndonesianDate(art.updatedAt)} ·{' '}
                            {art.readingTimeMinutes} mnt
                          </p>
                          <p className="font-editorial text-base font-medium text-[#163A5F] group-hover:text-[#80673F] leading-snug transition-colors break-words">
                            {art.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
