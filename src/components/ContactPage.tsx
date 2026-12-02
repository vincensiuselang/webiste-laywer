import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { OFFICES, PRACTICE_AREAS } from '../data/firmData';
import { validateConsultationInput } from '../lib/validation';
import { submitConsultation } from '../services/legalService';
import { PageHeader } from './PageHeader';
import { Reveal } from './Reveal';

interface ContactPageProps {
  prefilledPracticeArea?: string;
  onNavigateHome: () => void;
}

export function ContactPage({
  prefilledPracticeArea,
  onNavigateHome,
}: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [practiceArea, setPracticeArea] = useState(PRACTICE_AREAS[0].title);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (prefilledPracticeArea) {
      setPracticeArea(prefilledPracticeArea);
    }
  }, [prefilledPracticeArea]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedSuccess(false);

    const validationError = validateConsultationInput({
      fullName,
      email,
      phone,
      practiceArea,
      message,
    });

    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      await submitConsultation({
        fullName,
        email,
        phone,
        practiceArea,
        message,
      });
      setSubmittedSuccess(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (error) {
      setErrorMsg(
        error instanceof Error
          ? error.message
          : 'Gagal mengirim permintaan konsultasi. Silakan coba lagi.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex-1 bg-[#FBF9F5]">
      <PageHeader
        sectionLabel="Kontak & Konsultasi"
        title="Jadwalkan Konsultasi Hukum Bersama Tim Advokat Kami"
        description="Seluruh komunikasi awal dijamin kerahasiaannya sesuai Kode Etik Advokat Indonesia. Tim kami melayani konsultasi tatap muka maupun daring."
        onNavigateHome={onNavigateHome}
      />

      <section className="py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#163A5F] mb-3">
                Formulir Permintaan Konsultasi
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-7">
                Lengkapi formulir berikut dan sekretariat kami akan menghubungi
                Anda dalam waktu maksimal 1 hari kerja untuk penjadwalan.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#E7E0D3] p-7 space-y-5"
              >
                {submittedSuccess && (
                  <div
                    role="status"
                    className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-sm flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        Permintaan Konsultasi Berhasil Dikirim
                      </p>
                      <p className="text-xs mt-1">
                        Terima kasih. Sekretariat Bungaran Samosir akan segera
                        menghubungi Anda untuk konfirmasi jadwal pertemuan.
                      </p>
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Adi Prakoso"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Nomor Telepon / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      maxLength={40}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+62 812 3456 7890"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={150}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@perusahaan.co.id"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-area"
                      className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                    >
                      Bidang Layanan Hukum
                    </label>
                    <select
                      id="contact-area"
                      value={practiceArea}
                      onChange={(e) => setPracticeArea(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                    >
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                      {prefilledPracticeArea &&
                        !PRACTICE_AREAS.some(
                          (a) => a.title === prefilledPracticeArea
                        ) && (
                          <option value={prefilledPracticeArea}>
                            {prefilledPracticeArea}
                          </option>
                        )}
                      <option value="Konsultasi Hukum Umum">
                        Konsultasi Hukum Umum
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#163A5F] mb-1.5"
                  >
                    Ringkasan Permasalahan Hukum
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Jelaskan secara singkat konteks permasalahan atau pendampingan yang dibutuhkan..."
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E7E0D3] text-sm text-[#121A29] focus:outline-none focus:border-[#9C8152]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting
                    ? 'Mengirim Permintaan...'
                    : 'Kirim Permintaan Konsultasi'}
                </button>
              </form>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#163A5F] mb-3">
                Lokasi Kantor Perwakilan
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
                Melayani klien di kawasan bisnis utama Jakarta, Indonesia
                Timur, dan Bali.
              </p>

              <div className="border-t border-[#E7E0D3]">
                {OFFICES.map((office, idx) => (
                  <Reveal key={office.city} delay={idx * 0.06}>
                    <div className="py-6 border-b border-[#E7E0D3]">
                      <div className="flex items-baseline justify-between gap-4 mb-2.5">
                        <h3 className="font-editorial text-xl font-medium text-[#163A5F]">
                          {office.city}
                        </h3>
                        <span className="text-xs font-medium text-[#80673F]">
                          {office.label}
                        </span>
                      </div>

                      <div className="space-y-2 text-sm text-[#4B5563]">
                        <p className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#9C8152] shrink-0 mt-1" />
                          <span>{office.address}</span>
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-[#374151]">
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Phone className="w-3.5 h-3.5 text-[#80673F]" />
                            {office.phone}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-[#80673F]" />
                            {office.email}
                          </span>
                        </div>
                        <p className="text-xs text-[#6B7280] pt-1">
                          {office.hours}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}

