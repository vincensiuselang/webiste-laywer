import React, { useState } from 'react';
import { ArrowRight, Scale } from 'lucide-react';
import { LAWYERS } from '../data/firmData';
import { PageHeader } from './PageHeader';
import { Reveal } from './Reveal';

interface LawyersPageProps {
  onNavigateHome: () => void;
  onConsultWithSpecialty: (specialty: string) => void;
}

export function LawyersPage({
  onNavigateHome,
  onConsultWithSpecialty,
}: LawyersPageProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <main className="flex-1 bg-[#FBF9F5]">
      <PageHeader
        sectionLabel="Tim Pengacara"
        title="Advokat & Konsultan Hukum Berlisensi"
        description="Tim kami terdiri dari praktisi litigasi dan korporasi yang aktif beracara di seluruh peradilan Indonesia serta forum arbitrase nasional maupun internasional."
        onNavigateHome={onNavigateHome}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-[1600px] mx-auto px-6 divide-y divide-[#E7E0D3]">
          {LAWYERS.map((lawyer) => (
            <Reveal key={lawyer.id} delay={0.04}>
              <article className="py-12 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-4 aspect-[4/5] bg-[#163A5F] overflow-hidden">
                  {!failedImages[lawyer.id] ? (
                    <img
                      src={lawyer.imagePath}
                      alt={`Potret ${lawyer.name}, ${lawyer.role}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [lawyer.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#BBA06C]">
                      <Scale className="w-10 h-10 mb-3" />
                      <p className="font-editorial text-lg text-white">
                        {lawyer.name}
                      </p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 mb-5 border-b border-[#E7E0D3]">
                    <div>
                      <p className="text-xs font-medium text-[#80673F] mb-1">
                        {lawyer.role} · {lawyer.specialty}
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-medium text-[#163A5F]">
                        {lawyer.name}
                      </h2>
                    </div>
                    <span className="text-xs text-[#6B7280]">
                      {lawyer.languages}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-[#4B5563] mb-4">
                    {lawyer.barAdmission}
                  </p>

                  <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed mb-7 max-w-[68ch]">
                    {lawyer.bio}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
                    <div>
                      <h3 className="font-sans text-xs font-semibold tracking-wider text-[#163A5F] mb-2.5">
                        Pendidikan
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#374151]">
                        {lawyer.education.map((edu) => (
                          <li key={edu}>{edu}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-sans text-xs font-semibold tracking-wider text-[#163A5F] mb-2.5">
                        Pengalaman Utama
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#374151]">
                        {lawyer.notableExperience.map((exp) => (
                          <li key={exp} className="leading-relaxed">
                            — {exp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onConsultWithSpecialty(lawyer.specialty)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#163A5F] border-b border-[#163A5F]/40 hover:border-[#9C8152] hover:text-[#80673F] pb-1 transition-colors cursor-pointer"
                    >
                      Jadwalkan konsultasi bidang ini
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
