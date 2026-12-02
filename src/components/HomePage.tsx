import React, { useMemo, useState } from 'react';
import { ArrowRight, Scale } from 'lucide-react';
import { FIRM_METRICS, LAWYERS, PRACTICE_AREAS } from '../data/firmData';
import { useFirebase } from '../context/FirebaseContext';
import { formatIndonesianDate } from '../lib/validation';
import { Article } from '../types/legal';
import { AppRoute } from './Footer';
import { HeroSection } from './HeroSection';
import { Reveal } from './Reveal';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onSelectPracticeArea: (practiceId: string) => void;
  onSelectArticle: (article: Article) => void;
}

export function HomePage({
  onNavigate,
  onSelectPracticeArea,
  onSelectArticle,
}: HomePageProps) {
  const { articles, articlesLoading } = useFirebase();
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});

  const publishedArticles = useMemo(
    () => articles.filter((a) => a.status === 'published'),
    [articles]
  );

  const recentArticles = publishedArticles.slice(0, 3);
  const leadLawyers = LAWYERS.slice(0, 2);

  return (
    <main className="flex-1">
      <HeroSection
        videoSrc="/assets/hero-firm-reel.mp4"
        onConsultClick={() => onNavigate('/kontak')}
      />

      {/* Trust Bar: Firm Metrics */}
      <section className="bg-[#163A5F] border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-6 py-10 md:py-12">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-y-0">
              {FIRM_METRICS.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`text-center lg:text-left ${
                    index > 0 ? 'lg:border-l lg:border-white/10 lg:pl-6' : ''
                  }`}
                >
                  <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#BBA06C] mb-1.5">
                    {metric.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#D1D5DB] leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 1: Quiet Editorial Manifesto + Minimal Ruled Practice List */}
      <section className="py-20 md:py-28 bg-[#FBF9F5] border-b border-[#E7E0D3]">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-medium text-[#80673F] mb-3">
                Bidang Praktik
              </p>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#163A5F] leading-snug mb-5">
                Solusi Hukum yang Terukur untuk Bisnis dan Sengketa Kompleks
              </h2>
              <p className="text-sm md:text-base text-[#4B5563] leading-relaxed mb-7">
                Setiap perkara ditangani langsung oleh tim advokat yang
                memadukan ketajaman ruang sidang dengan pemahaman strategis
                dunia usaha.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/layanan')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#163A5F] border-b border-[#163A5F]/40 hover:border-[#9C8152] hover:text-[#80673F] pb-1 transition-colors cursor-pointer"
              >
                Selengkapnya mengenai layanan
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 border-t border-[#E7E0D3]">
              {PRACTICE_AREAS.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => onSelectPracticeArea(area.id)}
                  className="group w-full text-left py-4.5 border-b border-[#E7E0D3] flex items-center justify-between gap-4 hover:px-2 transition-all cursor-pointer"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-[#80673F] tabular-nums shrink-0">
                      {area.number}
                    </span>
                    <span className="font-editorial text-lg sm:text-xl font-medium text-[#163A5F] group-hover:text-[#80673F] transition-colors">
                      {area.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#80673F] transition-colors shrink-0" />
                </button>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 2: Clean Partner Portraits */}
      <section className="py-20 md:py-28 bg-[#F4EFE6] border-b border-[#E7E0D3]">
        <div className="max-w-[1600px] mx-auto px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium text-[#80673F] mb-2">
                Tim Pimpinan
              </p>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#163A5F]">
                Partner &amp; Advokat Utama
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/pengacara')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#163A5F] border-b border-[#163A5F]/40 hover:border-[#9C8152] hover:text-[#80673F] pb-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lihat seluruh tim pengacara
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {leadLawyers.map((lawyer, index) => (
              <Reveal key={lawyer.id} delay={index * 0.1}>
                <button
                  type="button"
                  onClick={() => onNavigate('/pengacara')}
                  className="group w-full text-left grid grid-cols-1 sm:grid-cols-12 gap-6 items-center cursor-pointer"
                >
                  <div className="sm:col-span-5 aspect-[4/5] bg-[#163A5F] overflow-hidden">
                    {!failedPortraits[lawyer.id] ? (
                      <img
                        src={lawyer.imagePath}
                        alt={lawyer.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedPortraits((prev) => ({
                            ...prev,
                            [lawyer.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-[#BBA06C]">
                        <Scale className="w-10 h-10" />
                      </div>
                    )}
                  </div>

                  <div className="sm:col-span-7">
                    <p className="text-xs font-medium text-[#80673F] mb-1.5">
                      {lawyer.role}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-medium text-[#163A5F] group-hover:text-[#80673F] transition-colors mb-2">
                      {lawyer.name}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {lawyer.specialty}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Clean Broadsheet-Style Latest Publications */}
      <section className="py-20 md:py-28 bg-[#FBF9F5]">
        <div className="max-w-[1600px] mx-auto px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#E7E0D3]">
            <div>
              <p className="text-xs font-medium text-[#80673F] mb-2">
                Wawasan Legal
              </p>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#163A5F]">
                Artikel Hukum Terbaru
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/artikel')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#163A5F] border-b border-[#163A5F]/40 hover:border-[#9C8152] hover:text-[#80673F] pb-1 transition-colors cursor-pointer"
            >
              Semua artikel
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          {articlesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-44 bg-[#F4EFE6]/70 animate-pulse"
                />
              ))}
            </div>
          ) : recentArticles.length === 0 ? (
            <div className="py-12 border-b border-[#E7E0D3] text-sm text-[#6B7280]">
              Belum ada artikel publik yang ditampilkan saat ini.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {recentArticles.map((article, index) => (
                <Reveal key={article.id} delay={index * 0.08}>
                  <article
                    onClick={() => onSelectArticle(article)}
                    className="group h-full flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] mb-3 tabular-nums">
                        <span className="font-medium text-[#80673F]">
                          {article.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatIndonesianDate(article.updatedAt)}</span>
                      </div>
                      <h3 className="text-xl font-medium text-[#163A5F] leading-snug mb-3 group-hover:text-[#80673F] transition-colors break-words">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed line-clamp-3 mb-5 break-words">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E7E0D3] flex items-center justify-between text-xs text-[#6B7280]">
                      <span className="truncate max-w-[180px]">
                        {article.authorName}
                      </span>
                      <span className="font-medium text-[#163A5F] group-hover:text-[#80673F] whitespace-nowrap shrink-0">
                        Baca →
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
