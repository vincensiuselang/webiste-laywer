import React from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { EDITORIAL_COVER_IMAGE, FIRM_METRICS } from '../data/firmData';
import { PageHeader } from './PageHeader';
import { Reveal } from './Reveal';

interface AboutPageProps {
  onNavigateHome: () => void;
  onConsultClick: () => void;
}

const VALUE_PILLARS = [
  {
    icon: Scale,
    title: 'Integritas & Etika Profesi',
    description:
      'Setiap pendampingan hukum dijalankan sesuai Kode Etik Advokat Indonesia, dengan kerahasiaan klien sebagai prinsip yang tidak dapat ditawar.',
  },
  {
    icon: ShieldCheck,
    title: 'Presisi Strategis',
    description:
      'Analisis yuridis yang mendalam dipadukan dengan pemahaman konteks bisnis, agar setiap strategi penanganan perkara terukur dan dapat dipertanggungjawabkan.',
  },
  {
    icon: Building2,
    title: 'Jaringan Multi-Kota',
    description:
      'Kehadiran kantor di Jakarta, Makassar, dan Bali memungkinkan pendampingan yang responsif bagi klien di kawasan bisnis utama Indonesia.',
  },
  {
    icon: BadgeCheck,
    title: 'Tim Berlisensi Penuh',
    description:
      'Seluruh advokat terdaftar resmi sebagai anggota PERADI, dengan spesialisasi yang saling melengkapi di bidang litigasi, korporasi, dan arbitrase.',
  },
];

export function AboutPage({ onNavigateHome, onConsultClick }: AboutPageProps) {
  return (
    <main className="flex-1 bg-[#FBF9F5]">
      <PageHeader
        sectionLabel="Tentang Kami"
        title="Komitmen pada Ketepatan Hukum dan Hasil yang Terukur"
        description="Bungaran Samosir melayani klien korporasi dan individu dengan pendekatan yang menggabungkan ketegasan ruang sidang dan kecermatan penasihatan bisnis."
        onNavigateHome={onNavigateHome}
      />

      {/* Firm Story */}
      <section className="py-16 md:py-24 border-b border-[#E7E0D3]">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#80673F] mb-3">
                Filosofi Kami
              </p>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#163A5F] leading-snug mb-5">
                Hukum sebagai Instrumen Kepastian, Bukan Sekadar Formalitas
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#374151] leading-relaxed max-w-[68ch]">
                <p>
                  Bungaran Samosir dibangun atas keyakinan bahwa pendampingan
                  hukum yang baik tidak berhenti pada kepatuhan administratif,
                  melainkan menjadi fondasi keputusan bisnis yang berani dan
                  terukur. Tim kami menangani perkara litigasi, arbitrase
                  komersial, serta penasihatan korporasi dengan standar yang
                  sama ketatnya di setiap tingkatan.
                </p>
                <p>
                  Kami percaya bahwa kepercayaan klien dibangun melalui
                  komunikasi yang jujur sejak konsultasi pertama, strategi
                  yang realistis, dan eksekusi yang konsisten — baik untuk
                  sengketa bernilai tinggi maupun penasihatan rutin.
                </p>
              </div>

              <button
                type="button"
                onClick={onConsultClick}
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#163A5F] border-b border-[#163A5F]/40 hover:border-[#9C8152] hover:text-[#80673F] pb-1 transition-colors cursor-pointer"
              >
                Diskusikan kebutuhan hukum Anda
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="aspect-[4/5] bg-[#163A5F] overflow-hidden">
                <img
                  src={EDITORIAL_COVER_IMAGE}
                  alt="Ruang kerja firma hukum Bungaran Samosir"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="py-14 md:py-16 bg-[#F4EFE6] border-b border-[#E7E0D3]">
        <div className="max-w-[1600px] mx-auto px-6">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {FIRM_METRICS.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`text-center lg:text-left ${
                    index > 0 ? 'lg:border-l lg:border-[#E7E0D3] lg:pl-6' : ''
                  }`}
                >
                  <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#80673F] mb-1.5">
                    {metric.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="py-16 md:py-24 border-b border-[#E7E0D3]">
        <div className="max-w-[1600px] mx-auto px-6">
          <Reveal className="mb-12">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#80673F] mb-3">
              Mengapa Memilih Kami
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#163A5F] leading-snug max-w-2xl">
              Empat Prinsip yang Mendasari Setiap Penanganan Perkara
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {VALUE_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.08}>
                  <div className="border-t-2 border-[#9C8152] pt-5">
                    <Icon className="w-6 h-6 text-[#80673F] mb-4" />
                    <h3 className="font-editorial text-lg font-medium text-[#163A5F] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-[#163A5F]">
        <div className="max-w-[1600px] mx-auto px-6">
          <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-white mb-2">
                Siap Mendiskusikan Perkara Anda?
              </h2>
              <p className="text-sm text-[#D1D5DB] max-w-lg">
                Tim kami siap memberikan penilaian awal secara rahasia atas
                permasalahan hukum yang Anda hadapi.
              </p>
            </div>
            <button
              type="button"
              onClick={onConsultClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#BBA06C] text-[#163A5F] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Jadwalkan Konsultasi
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
