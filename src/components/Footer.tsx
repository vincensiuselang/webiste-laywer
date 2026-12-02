import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { WhatsAppGlyph } from './icons/WhatsAppGlyph';
import { OFFICES, WHATSAPP_DEFAULT_MESSAGE, WHATSAPP_NUMBER } from '../data/firmData';
import logoMark from '../assets/images/logo-mark.png';

export type AppRoute =
  | '/'
  | '/tentang'
  | '/layanan'
  | '/pengacara'
  | '/artikel'
  | '/kontak'
  | '/admin';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const FOOTER_NAV: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Beranda' },
  { route: '/tentang', label: 'Tentang Kami' },
  { route: '/layanan', label: 'Layanan Hukum' },
  { route: '/pengacara', label: 'Tim Pengacara' },
  { route: '/artikel', label: 'Artikel Hukum' },
  { route: '/kontak', label: 'Kontak' },
];

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE
)}`;

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B2238] text-[#D1D5DB] border-t border-white/10">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#80673F] via-[#BBA06C] to-[#80673F]" />

      <Reveal y={12} className="max-w-[1600px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="flex items-center gap-3 mb-4"
            >
              <img
                src={logoMark}
                alt="Logo Bungaran Samosir"
                className="w-9 h-9 shrink-0 object-contain"
              />
              <span className="font-editorial text-xl font-semibold text-white">
                Bungaran Samosir
              </span>
            </a>
            <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed">
              Advokat &amp; Konsultan Hukum — Layanan litigasi, arbitrase
              komersial, hukum korporasi, dan penasihatan regulasi di Jakarta,
              Makassar, dan Bali.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-[#BBA06C] hover:text-[#D3BE8C] transition-colors"
            >
              <WhatsAppGlyph variant="green" className="w-4 h-4 shrink-0" />
              Jadwalkan Konsultasi via WhatsApp
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="md:col-span-2 flex flex-col gap-3 text-sm"
          >
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#6B7280] mb-1">
              Navigasi
            </p>
            {FOOTER_NAV.map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className="hover:text-[#BBA06C] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="md:col-span-2 flex flex-col gap-3 text-sm">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#6B7280] mb-1">
              Kantor Layanan
            </p>
            {OFFICES.map((office) => (
              <div key={office.city}>
                <p className="text-white">{office.city}</p>
                <a
                  href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}
                  className="text-[#9CA3AF] hover:text-[#BBA06C] transition-colors"
                >
                  {office.phone}
                </a>
              </div>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-3 text-sm">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#6B7280] mb-1">
              Kontak Langsung
            </p>
            <a
              href={`mailto:${OFFICES[0].email}`}
              className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#BBA06C] transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {OFFICES[0].email}
            </a>
            <a
              href={`tel:${OFFICES[0].phone.replace(/[^+\d]/g, '')}`}
              className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#BBA06C] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              {OFFICES[0].phone}
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>
            © {new Date().getFullYear()} Bungaran Samosir Advocates. Seluruh
            hak cipta dilindungi.
          </p>
          <p>
            Seluruh artikel merupakan informasi hukum umum dan tidak menggantikan
            pendapat hukum resmi.
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
