import React from 'react';
import { WhatsAppGlyph } from './icons/WhatsAppGlyph';
import { WHATSAPP_DEFAULT_MESSAGE, WHATSAPP_NUMBER } from '../data/firmData';

export function WhatsAppFloatButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      title="Chat via WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-black/20 hover:scale-105 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163A5F]"
    >
      <WhatsAppGlyph variant="white" className="w-8 h-8" />
      <span className="sr-only">Chat via WhatsApp</span>
    </a>
  );
}
