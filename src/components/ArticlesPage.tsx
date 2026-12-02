import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';
import { formatIndonesianDate } from '../lib/validation';
import { ARTICLE_CATEGORIES, Article, ArticleCategory } from '../types/legal';
import { ArticleCoverVisual } from './ArticleCoverVisual';
import { PageHeader } from './PageHeader';
import { Reveal } from './Reveal';

interface ArticlesPageProps {
  activeCategory: ArticleCategory | 'Semua';
  onCategoryChange: (category: ArticleCategory | 'Semua') => void;
  onNavigateHome: () => void;
  onSelectArticle: (article: Article) => void;
}

export function ArticlesPage({
  activeCategory,
  onCategoryChange,
  onNavigateHome,
  onSelectArticle,
}: ArticlesPageProps) {
  const { articles, articlesLoading } = useFirebase();
  const [searchQuery, setSearchQuery] = useState('');

  const publishedArticles = useMemo(
    () => articles.filter((a) => a.status === 'published'),
    [articles]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedArticles.filter((article) => {
      const matchCat =
        activeCategory === 'Semua' || article.category === activeCategory;
      const matchSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.authorName.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [publishedArticles, activeCategory, searchQuery]);

  const leadArticle = filteredArticles[0] ?? null;
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <main className="flex-1 bg-[#FBF9F5]">
      <PageHeader
        sectionLabel="Artikel & Wawasan Hukum"
        title="Publikasi Analisis Regulasi dan Perkembangan Hukum"
        description="Kajian hukum aktual mengenai korporasi, penanaman modal, litigasi pidana dan perdata, arbitrase, ketenagakerjaan, serta pelindungan data pribadi."
        onNavigateHome={onNavigateHome}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-[1600px] mx-auto px-6">
          <Reveal immediate delay={0.05}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-10 border-b border-[#E7E0D3]">
              <div
                role="tablist"
                aria-label="Filter kategori artikel"
                className="flex items-center gap-1.5 overflow-x-auto pb-1"
              >
                <button
                  type="button"
                  onClick={() => onCategoryChange('Semua')}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === 'Semua'
                      ? 'bg-[#163A5F] text-white'
                      : 'bg-[#F4EFE6] text-[#374151] hover:text-[#163A5F]'
                  }`}
                >
                  Semua Topik
                </button>
                {ARTICLE_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeCategory === category
                        ? 'bg-[#163A5F] text-white'
                        : 'bg-[#F4EFE6] text-[#374151] hover:text-[#163A5F]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64 shrink-0">
                <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul atau topik..."
                  aria-label="Cari artikel hukum"
                  className="w-full pl-10 pr-4 py-2 bg-white border border-[#E7E0D3] text-sm text-[#121A29] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#9C8152]"
                />
              </div>
            </div>
          </Reveal>

          {articlesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white border border-[#E7E0D3] p-6 space-y-4 animate-pulse"
                >
                  <div className="aspect-[4/3] bg-[#E7E0D3]/60" />
                  <div className="h-3 w-1/2 bg-[#E7E0D3]/70" />
                  <div className="h-6 w-full bg-[#E7E0D3]/80" />
                </div>
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="bg-white border border-[#E7E0D3] p-12 text-center">
              <h2 className="text-xl font-semibold text-[#163A5F] mb-2">
                Tidak Ada Artikel yang Cocok
              </h2>
              <p className="text-sm text-[#4B5563] mb-6 max-w-md mx-auto">
                Belum ditemukan artikel pada kategori atau kata kunci pencarian
                yang Anda pilih.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onCategoryChange('Semua');
                }}
                className="px-5 py-2.5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] transition-colors cursor-pointer"
              >
                Tampilkan Semua Artikel
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {leadArticle && (
                <Reveal>
                  <article
                    onClick={() => onSelectArticle(leadArticle)}
                    className="group bg-white border border-[#E7E0D3] hover:border-[#9C8152] transition-colors grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-pointer"
                  >
                    <div className="lg:col-span-5">
                      <ArticleCoverVisual
                        preset={leadArticle.coverPreset}
                        category={leadArticle.category}
                        title={leadArticle.title}
                        coverImageUrl={leadArticle.coverImageUrl}
                        className="h-full min-h-[240px]"
                      />
                    </div>
                    <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] mb-3 tabular-nums">
                          <span className="font-semibold text-[#80673F]">
                            {leadArticle.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{formatIndonesianDate(leadArticle.updatedAt)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{leadArticle.readingTimeMinutes} menit baca</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-semibold text-[#163A5F] leading-snug mb-4 group-hover:text-[#80673F] transition-colors break-words">
                          {leadArticle.title}
                        </h2>

                        <p className="text-sm md:text-base text-[#4B5563] leading-relaxed mb-6 break-words">
                          {leadArticle.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#E7E0D3] flex items-center justify-between gap-4">
                        <div className="text-xs text-[#374151]">
                          <span className="font-semibold text-[#163A5F]">
                            {leadArticle.authorName}
                          </span>
                          <span aria-hidden="true"> · </span>
                          <span className="text-[#6B7280]">
                            {leadArticle.authorRole}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163A5F] group-hover:text-[#80673F] whitespace-nowrap shrink-0">
                          Baca Selengkapnya
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )}

              {secondaryArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {secondaryArticles.map((article, idx) => (
                    <Reveal key={article.id} delay={(idx % 3) * 0.06} className="flex">
                      <article
                        onClick={() => onSelectArticle(article)}
                        className="group w-full bg-white border border-[#E7E0D3] hover:border-[#9C8152] transition-colors flex flex-col justify-between cursor-pointer"
                      >
                        <div>
                          <ArticleCoverVisual
                            preset={article.coverPreset}
                            category={article.category}
                            title={article.title}
                            coverImageUrl={article.coverImageUrl}
                            className="aspect-[16/10]"
                          />

                          <div className="p-6">
                            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] mb-2.5 tabular-nums">
                              <span className="font-semibold text-[#80673F]">
                                {article.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{formatIndonesianDate(article.updatedAt)}</span>
                              <span aria-hidden="true">·</span>
                              <span>{article.readingTimeMinutes} mnt</span>
                            </div>

                            <h3 className="text-xl font-semibold text-[#163A5F] leading-snug mb-3 group-hover:text-[#80673F] transition-colors break-words">
                              {article.title}
                            </h3>

                            <p className="text-sm text-[#4B5563] leading-relaxed line-clamp-3 break-words">
                              {article.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 py-4 border-t border-[#E7E0D3] flex items-center justify-between text-xs">
                          <span className="font-medium text-[#374151] truncate max-w-[180px]">
                            {article.authorName}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#163A5F] group-hover:text-[#80673F] whitespace-nowrap shrink-0">
                            Baca
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
