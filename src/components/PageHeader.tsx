import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  description: string;
  onNavigateHome: () => void;
}

export function PageHeader({
  sectionLabel,
  title,
  description,
  onNavigateHome,
}: PageHeaderProps) {
  return (
    <section className="bg-[#163A5F] text-[#FBF9F5] border-b border-white/10">
      <div className="max-w-[1600px] mx-auto px-6 py-12 md:py-16">
        <Reveal immediate delay={0.04} y={12}>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#BBA06C] mb-4"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Beranda
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-[#D1D5DB]">{sectionLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl font-medium text-white leading-[1.18]">
                {title}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#D1D5DB] leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
