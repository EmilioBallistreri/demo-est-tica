import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, cliente } from '../config/applyClientConfig';

interface WhatsAppFloatProps {
  hidden?: boolean;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ hidden = false }) => {
  if (hidden) return null;

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label={`Escribir por WhatsApp a ${cliente.marca.nombre}`}
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-4 py-3 text-white shadow-[0_12px_28px_-6px_rgba(0,0,0,0.38)] transition-transform hover:scale-[1.03] hover:bg-[var(--color-whatsapp-hover)] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="text-xs font-semibold tracking-wide sm:text-sm">WhatsApp</span>
    </a>
  );
};
