import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppRoute } from './Footer';
import logoMark from '../assets/images/logo-mark.png';

interface NavbarProps {
  currentPath: string;
  transparentOverHero?: boolean;
  onNavigate: (route: AppRoute) => void;
}

const NAV_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Beranda' },
  { route: '/tentang', label: 'Tentang Kami' },
  { route: '/layanan', label: 'Layanan' },
  { route: '/pengacara', label: 'Pengacara' },
  { route: '/artikel', label: 'Artikel' },
  { route: '/kontak', label: 'Kontak' },
];

export function Navbar({
  currentPath,
  transparentOverHero = false,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isOverlay = transparentOverHero && !scrolled && !mobileOpen;

  const isRouteActive = (route: AppRoute) => {
    if (route === '/') return currentPath === '/';
    return currentPath === route || currentPath.startsWith(`${route}/`);
  };

  const handleNavClick = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`${
        transparentOverHero ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-40 transition-colors duration-200 ${
        isOverlay
          ? 'bg-gradient-to-b from-[#0B2238]/70 to-transparent border-b border-transparent'
          : 'bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E7E0D3]'
      }`}
    >
      <div
        className={`h-[2px] w-full bg-gradient-to-r from-[#80673F] via-[#BBA06C] to-[#80673F] transition-opacity duration-200 ${
          isOverlay ? 'opacity-70' : 'opacity-100'
        }`}
      />

      <div className="max-w-[1600px] mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-6 md:gap-8">
        <div className="flex items-center gap-4 md:gap-6 min-w-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="flex items-center gap-3 shrink-0 min-w-0"
          >
            <img
              src={logoMark}
              alt="Logo Bungaran Samosir"
              className="w-9 h-9 md:w-10 md:h-10 shrink-0 object-contain"
            />
            <span className="flex flex-col leading-none min-w-0">
              <span
                className={`font-editorial text-xl md:text-[22px] font-semibold tracking-tight whitespace-nowrap transition-colors ${
                  isOverlay ? 'text-white' : 'text-[#163A5F]'
                }`}
              >
                Bungaran Samosir
              </span>
              <span
                className={`hidden md:block text-[10px] font-medium tracking-[0.2em] uppercase mt-1.5 whitespace-nowrap transition-colors ${
                  isOverlay ? 'text-white/60' : 'text-[#80673F]'
                }`}
              >
                Advokat &amp; Konsultan Hukum
              </span>
            </span>
          </a>

          <div
            className={`hidden lg:block h-8 w-px shrink-0 transition-colors ${
              isOverlay ? 'bg-white/20' : 'bg-[#E7E0D3]'
            }`}
          />

          <nav
            aria-label="Navigasi utama"
            className={`hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide transition-colors ${
              isOverlay ? 'text-white/85' : 'text-[#4B5563]'
            }`}
          >
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.route);
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.route);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#9C8152] after:transition-all after:duration-200 ${
                    active
                      ? isOverlay
                        ? 'text-white after:w-full'
                        : 'text-[#163A5F] after:w-full'
                      : isOverlay
                      ? 'hover:text-white after:w-0 hover:after:w-full'
                      : 'hover:text-[#163A5F] after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('/kontak')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C8152] ${
              isOverlay
                ? 'border border-white/45 text-white hover:bg-white hover:text-[#163A5F]'
                : 'bg-[#163A5F] text-[#FBF9F5] hover:bg-[#204D7D]'
            }`}
          >
            Konsultasi
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden p-2 transition-colors cursor-pointer ${
              isOverlay
                ? 'text-white hover:bg-white/10'
                : 'text-[#163A5F] hover:bg-[#F4EFE6]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#FBF9F5] border-b border-[#E7E0D3] px-6 py-4 space-y-1">
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(item.route);
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.route);
                }}
                className={`block py-2.5 text-sm border-b border-[#E7E0D3]/60 last:border-b-0 ${
                  active ? 'font-semibold text-[#163A5F]' : 'font-medium text-[#374151]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('/kontak')}
            className="mt-3 w-full py-2.5 px-4 bg-[#163A5F] text-white text-sm font-medium cursor-pointer"
          >
            Konsultasi
          </button>
        </div>
      )}
    </header>
  );
}
