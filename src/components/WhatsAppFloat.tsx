import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const WhatsAppFloat: React.FC = () => {
  const href = `https://wa.me/${CLINIC_INFO.whatsappGlobal}?text=${encodeURIComponent(
    'Hola, quiero consultar por turnos y tratamientos en ELÉA Medicina Estética.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Consultar por WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#2B3D32] px-4 py-3 text-[#FAF8F5] shadow-[0_12px_30px_-8px_rgba(30,27,24,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1E1B18] sm:right-7 sm:bottom-7 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 text-[#C6AD8F]" />
      <span className="hidden text-xs font-medium tracking-[0.12em] uppercase sm:inline">
        Turnos WhatsApp
      </span>
    </a>
  );
};
