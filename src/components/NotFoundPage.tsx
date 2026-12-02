import React from 'react';

interface NotFoundPageProps {
  onNavigateHome: () => void;
  onConsultClick: () => void;
}

export function NotFoundPage({ onNavigateHome, onConsultClick }: NotFoundPageProps) {
  return (
    <main className="flex-1 bg-[#FBF9F5] flex items-center justify-center px-6 py-24">
      <div className="max-w-lg w-full text-center">
        <p className="font-editorial text-6xl font-semibold text-[#163A5F] mb-4">
          404
        </p>
        <h1 className="text-2xl font-semibold text-[#163A5F] mb-3">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm text-[#4B5563] mb-8 leading-relaxed">
          Halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau
          alamatnya salah ketik. Silakan kembali ke beranda atau hubungi kami
          untuk bantuan.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onNavigateHome}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] cursor-pointer transition-colors"
          >
            Kembali ke Beranda
          </button>
          <button
            type="button"
            onClick={onConsultClick}
            className="w-full sm:w-auto px-6 py-2.5 border border-[#163A5F] text-[#163A5F] text-sm font-medium hover:bg-[#163A5F] hover:text-white cursor-pointer transition-colors"
          >
            Hubungi Kami
          </button>
        </div>
      </div>
    </main>
  );
}
