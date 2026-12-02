// Google Analytics 4 — hanya aktif kalau VITE_GA_MEASUREMENT_ID diisi.
// TODO: minta Measurement ID (format G-XXXXXXXXXX) dari pemilik akun GA4
// klien, lalu isi VITE_GA_MEASUREMENT_ID di .env.local sebelum go-live.
// Selama kosong, modul ini tidak melakukan apa-apa (tidak ada script pihak
// ketiga yang dimuat, tidak ada data yang dikirim).

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as
  | string
  | undefined;

let initialized = false;

export function initAnalytics(): void {
  if (initialized || !GA_MEASUREMENT_ID || typeof window === 'undefined') {
    return;
  }
  initialized = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  const gtag = (...args: unknown[]) => {
    window.dataLayer.push(args);
  };
  window.gtag = gtag;

  gtag('js', new Date());
  // send_page_view dimatikan di sini karena routing-nya client-side
  // (pushState manual) — page_view dikirim manual lewat trackPageView()
  // setiap kali currentPath berubah, bukan cuma sekali saat load awal.
  gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
}

export function trackPageView(path: string): void {
  if (!GA_MEASUREMENT_ID || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
