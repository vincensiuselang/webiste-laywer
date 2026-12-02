import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Edit3 } from 'lucide-react';
import { formatIndonesianDate } from '../lib/validation';
import { Article } from '../types/legal';
import { ArticleCoverVisual } from './ArticleCoverVisual';
import { ArticleVideoEmbed } from './ArticleVideoEmbed';
import { Reveal } from './Reveal';

interface ArticleReaderViewProps {
  article: Article;
  allArticles: Article[];
  isAdmin: boolean;
  onBack: () => void;
  onSelectArticle: (article: Article) => void;
  onEditInAdmin: (article: Article) => void;
  onConsultClick: () => void;
}

export function ArticleReaderView({
  article,
  allArticles,
  isAdmin,
  onBack,
  onSelectArticle,
  onEditInAdmin,
  onConsultClick,
}: ArticleReaderViewProps) {
  const [copied, setCopied] = useState(false);

  const relatedArticles = useMemo(() => {
    return allArticles
      .filter((a) => a.id !== article.id && a.status === 'published')
      .sort((a, b) => {
        if (a.category === article.category && b.category !== article.category) {
          return -1;
        }
        if (b.category === article.category && a.category !== article.category) {
          return 1;
        }
        return 0;
      })
      .slice(0, 3);
  }, [allArticles, article.id, article.category]);

  const blocks = useMemo(() => {
    return article.content
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
  }, [article.content]);

  const handleCopyTitle = async () => {
    try {
      await navigator.clipboard.writeText(
        `${article.title} — Bungaran Samosir (${window.location.href})`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="bg-[#FBF9F5] min-h-screen py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal immediate>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-[#E7E0D3]">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#163A5F] hover:text-[#80673F] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Daftar Artikel
            </button>

            <div className="flex items-center gap-3">
              {isAdmin && !article.isSeedFallback && (
                <button
                  type="button"
                  onClick={() => onEditInAdmin(article)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#163A5F] text-white text-xs font-medium hover:bg-[#204D7D] transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Artikel Ini
                </button>
              )}
              <button
                type="button"
                onClick={handleCopyTitle}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#E7E0D3] text-xs font-medium text-[#374151] hover:border-[#9C8152] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803D]" />
                    Tautan Disalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Salin Referensi
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        <article>
          <Reveal immediate delay={0.05}>
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] mb-4 tabular-nums">
                <span className="font-semibold text-[#80673F]">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{formatIndonesianDate(article.updatedAt)}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readingTimeMinutes} menit baca</span>
                {article.status === 'draft' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#B45309]">
                      Disembunyikan (Hanya Admin)
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#163A5F] leading-[1.18] mb-5 break-words">
                {article.title}
              </h1>

              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-6 break-words">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between py-4 border-y border-[#E7E0D3] text-sm">
                <div>
                  <span className="font-semibold text-[#163A5F]">
                    {article.authorName}
                  </span>
                  <span className="text-[#6B7280]"> · {article.authorRole}</span>
                </div>
                <span className="text-xs font-mono text-[#6B7280]">
                  Bungaran Samosir
                </span>
              </div>
            </header>
          </Reveal>

          <Reveal immediate delay={0.1}>
            <div className="mb-10 border border-[#E7E0D3]">
              <ArticleCoverVisual
                preset={article.coverPreset}
                category={article.category}
                title={article.title}
                coverImageUrl={article.coverImageUrl}
                className="aspect-[16/8]"
              />
            </div>
          </Reveal>

          <Reveal>
            <div className="space-y-5 text-[#1F2937] text-base md:text-[17px] leading-[1.75] break-words">
            {blocks.map((block, index) => {
              const isHeading =
                block.length < 95 &&
                !block.endsWith('.') &&
                !block.endsWith(':') &&
                !block.startsWith('1.') &&
                !block.startsWith('-');

              if (block.startsWith('## ')) {
                return (
                  <h2
                    key={index}
                    className="font-editorial text-2xl font-semibold text-[#163A5F] pt-4"
                  >
                    {block.replace(/^##\s+/, '')}
                  </h2>
                );
              }

              if (isHeading && index > 0) {
                return (
                  <h2
                    key={index}
                    className="font-editorial text-2xl font-semibold text-[#163A5F] pt-4"
                  >
                    {block}
                  </h2>
                );
              }

              if (block.includes('\n1.') || block.startsWith('1. ')) {
                const lines = block.split('\n').filter(Boolean);
                return (
                  <div key={index} className="space-y-2.5 pl-1 py-2">
                    {lines.map((line, lineIdx) => (
                      <p key={lineIdx} className="leading-[1.7]">
                        {line}
                      </p>
                    ))}
                  </div>
                );
              }

              return <p key={index}>{block}</p>;
            })}
            </div>
          </Reveal>
        </article>

        {article.videoUrl?.trim() && (
          <ArticleVideoEmbed url={article.videoUrl} />
        )}

        <Reveal>
          <div className="mt-14 p-7 bg-[#163A5F] text-[#FBF9F5]">
            <p className="text-xs font-medium text-[#BBA06C] mb-2">
              Diskusikan Kebutuhan Hukum Anda
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              Membutuhkan Pendampingan Terkait Topik Ini?
            </h3>
            <p className="text-sm text-[#D1D5DB] leading-relaxed mb-5">
              Tim advokat kami siap memberikan analisis hukum yang disesuaikan
              dengan struktur bisnis maupun posisi perkara Anda.
            </p>
            <button
              type="button"
              onClick={onConsultClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#9C8152] text-[#0B2238] text-sm font-semibold hover:bg-[#BBA06C] transition-colors cursor-pointer"
            >
              Jadwalkan Konsultasi
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>

        {relatedArticles.length > 0 && (
          <Reveal>
            <section className="mt-16 pt-12 border-t border-[#E7E0D3]">
              <h2 className="text-2xl font-medium text-[#163A5F] mb-6">
                Artikel Hukum Lainnya
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedArticles.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectArticle(rel)}
                    className="group text-left pb-5 border-b border-[#E7E0D3] hover:border-[#9C8152] transition-colors flex flex-col justify-between cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#80673F] mb-2 truncate">
                        {rel.category}
                      </p>
                      <h3 className="text-base font-medium text-[#163A5F] group-hover:text-[#80673F] leading-snug mb-2 transition-colors break-words line-clamp-2">
                        {rel.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#6B7280] mt-3 tabular-nums">
                      {formatIndonesianDate(rel.updatedAt)} ·{' '}
                      {rel.readingTimeMinutes} mnt
                    </p>
                  </button>
                ))}
              </div>
            </section>
          </Reveal>
        )}
      </div>
    </main>
  );
}
