import React from 'react';
import { Calendar, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, cliente } from '../config/applyClientConfig';

export const FinalCtaFooter: React.FC = () => {
  return (
    <>
      {/* Final Conversion CTA Section */}
      <section
        id="contacto"
        className="bg-[var(--color-primary)] py-14 text-[#FAF8F5] sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D4BA9A] uppercase">
            {cliente.cierre.kicker}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-5xl">
            {cliente.cierre.titulo}
          </h2>
          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#FAF8F5]/80 sm:text-base">
            {cliente.cierre.bajada}
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-whatsapp-hover)] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              {cliente.cierre.ctaTexto}
            </a>

            {cliente.contacto.turneroUrl ? (
              <a
                href={cliente.contacto.turneroUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                <Calendar className="h-4 w-4" />
                Abrir turnero online
              </a>
            ) : (
              <a
                href="#turno-rapido"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                <Calendar className="h-4 w-4" />
                Completar formulario rápido
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#FAF8F5]/75">
            <a
              href={`tel:${cliente.contacto.telefono.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4BA9A]" />
              {cliente.contacto.telefono}
            </a>
            <a
              href={`mailto:${cliente.contacto.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#D4BA9A]" />
              {cliente.contacto.email}
            </a>
            <a
              href={cliente.contacto.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5 text-[#D4BA9A]" />
              {cliente.contacto.instagramHandle}
            </a>
          </div>
        </div>
      </section>

      {/* Compact Footer (extra bottom padding on mobile so floating WhatsApp never overlaps) */}
      <footer className="border-t border-white/10 bg-[#171412] pt-10 pb-24 text-[#FAF8F5]/75 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <BrandLogo variant="light" compact />
              <p className="mt-3 flex items-center gap-1.5 text-xs text-[#FAF8F5]/70">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4BA9A]" />
                {cliente.ubicacion.direccion}
              </p>
            </div>

            <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
              <a href="#inicio" className="hover:text-white">
                Inicio
              </a>
              <a href="#servicios" className="hover:text-white">
                Servicios
              </a>
              <a href="#resenas" className="hover:text-white">
                Reseñas
              </a>
              <a href="#ubicacion" className="hover:text-white">
                Ubicación
              </a>
              <a
                href={cliente.contacto.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Ficha en Google
              </a>
              <a
                href={cliente.contacto.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[0.72rem] text-[#FAF8F5]/55 md:flex-row">
            <p>
              © {new Date().getFullYear()} {cliente.marca.nombre} — {cliente.marca.rubro} en{' '}
              {cliente.marca.zona}.
            </p>
            <p>{cliente.legal.aviso}</p>
          </div>
        </div>
      </footer>
    </>
  );
};
