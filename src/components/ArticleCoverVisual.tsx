import React, { useState } from 'react';
import { BookOpen, ImageOff, Scale } from 'lucide-react';
import { EDITORIAL_COVER_IMAGE, HERO_CHAMBER_IMAGE } from '../data/firmData';
import { CoverPreset } from '../types/legal';

interface ArticleCoverVisualProps {
  preset: CoverPreset;
  category: string;
  title: string;
  className?: string;
  coverImageUrl?: string;
}

export function ArticleCoverVisual({
  preset,
  category,
  title,
  className = 'aspect-[4/3]',
  coverImageUrl,
}: ArticleCoverVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (preset === 'custom-upload') {
    if (coverImageUrl && !imgError) {
      return (
        <div className={`relative w-full overflow-hidden bg-[#163A5F] ${className}`}>
          <img
            src={coverImageUrl}
            alt={title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B2238]/45 via-transparent to-transparent"
          />
        </div>
      );
    }
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#F4EFE6] border border-dashed border-[#C9BD9E] flex flex-col items-center justify-center gap-2 text-[#80673F] ${className}`}
      >
        <ImageOff className="w-6 h-6" />
        <p className="text-xs font-medium">
          {imgError ? 'Gambar gagal dimuat' : 'Belum ada gambar sampul'}
        </p>
      </div>
    );
  }

  if (preset === 'editorial-desk' && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#163A5F] ${className}`}>
        <img
          src={EDITORIAL_COVER_IMAGE}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B2238]/45 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (preset === 'chambers' && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#163A5F] ${className}`}>
        <img
          src={HERO_CHAMBER_IMAGE}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B2238]/50 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (preset === 'ivory-brief') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#F4EFE6] border-b border-[#E7E0D3] p-6 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-[#80673F]">
          <span className="text-xs font-medium tracking-wide">{category}</span>
          <BookOpen className="w-4 h-4" />
        </div>
        <div className="my-auto">
          <div className="w-10 h-[1.5px] bg-[#9C8152] mb-3" />
          <p className="font-editorial text-lg text-[#163A5F] line-clamp-2 leading-snug">
            {title}
          </p>
        </div>
        <div className="text-[11px] font-mono text-[#6B7280] tracking-wide">
          CATATAN HUKUM DHARMA &amp; REKAN
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#204D7D] via-[#163A5F] to-[#0B2238] p-6 flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between text-[#BBA06C]">
        <span className="text-xs font-medium tracking-wide">{category}</span>
        <Scale className="w-4 h-4" />
      </div>
      <div className="my-auto">
        <div className="w-10 h-[1.5px] bg-[#9C8152] mb-3" />
        <p className="font-editorial text-lg text-white line-clamp-2 leading-snug">
          {title}
        </p>
      </div>
      <div className="text-[11px] font-mono text-[#D1D5DB]/80 tracking-wide">
        PUBLIKASI LEGAL TERKURASI
      </div>
    </div>
  );
}
