import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_CHAMBER_IMAGE } from '../data/firmData';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  videoSrc?: string;
  onConsultClick: () => void;
}

export function HeroSection({
  videoSrc = '/assets/hero-firm-reel.mp4',
  onConsultClick,
}: HeroSectionProps) {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section className="w-full bg-[#0B2238] text-[#FBF9F5]">
      <div className="relative w-full min-h-[82vh] md:min-h-[88vh] flex flex-col justify-end overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B2238] overflow-hidden"
        >
          <img
            src={HERO_CHAMBER_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-40 saturate-[0.8]"
          />
          {!videoFailed && (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={HERO_CHAMBER_IMAGE}
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 w-full h-full object-cover opacity-60 saturate-[0.85]"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-[#0B2238]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2238]/90 via-[#0B2238]/30 to-[#0B2238]/55" />
        </div>

        <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 pt-32 pb-12 md:pb-16">
          <Reveal immediate delay={0.05} y={14} className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.15] tracking-tight text-white mb-4 max-w-xl">
              Pendampingan Hukum dengan Ketegasan dan Integritas
            </h1>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-md mb-7">
              Litigasi, arbitrase komersial, dan penasihatan korporasi di
              Jakarta, Makassar, dan Bali.
            </p>

            <button
              type="button"
              onClick={onConsultClick}
              className="inline-flex items-center gap-2.5 text-sm font-medium text-[#BBA06C] border-b border-[#BBA06C]/60 hover:text-white hover:border-white pb-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BBA06C]"
            >
              Jadwalkan Konsultasi
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

