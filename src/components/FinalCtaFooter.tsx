import React from 'react';
import { Calendar, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';

export const FinalCtaFooter: React.FC = () => {
  const isVisita = cliente.agenda.modo === 'visita';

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
            <Link
              to="/turnos"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF8F5] px-7 py-4 text-sm font-semibold text-[#1E1B18] transition-colors hover:bg-[#D4BA9A] sm:w-auto"
            >
              <Calendar className="h-4 w-4" />
              {isVisita ? 'Abrir agenda de visita' : 'Abrir turnero online'}
            </Link>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-whatsapp-hover)] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              {cliente.cierre.ctaTexto}
            </a>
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

      {/* Structured Local SEO Footer */}
      <footer className="border-t border-white/10 bg-[#171412] pt-12 pb-24 text-[#FAF8F5]/75 sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-12">
            {/* Brand & Address */}
            <div className="md:col-span-4">
              <Link to="/">
                <BrandLogo variant="light" compact />
              </Link>
              <p className="mt-3 text-xs leading-relaxed text-[#FAF8F5]/65">
                {cliente.marca.descripcionCorta}
              </p>
              <p className="mt-3 flex items-start gap-1.5 text-xs text-[#FAF8F5]/75">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4BA9A]" />
                {cliente.ubicacion.direccion}
              </p>
            </div>

            {/* Services SEO Links */}
            <div className="md:col-span-3">
              <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#D4BA9A] uppercase">
                Servicios
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link to="/servicios" className="font-semibold text-white hover:text-[#D4BA9A]">
                    Todos los servicios
                  </Link>
                </li>
                {cliente.servicios.items.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <Link to={`/servicios/${item.slug}`} className="hover:text-white">
                      {item.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Zones SEO Links */}
            <div className="md:col-span-3">
              <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#D4BA9A] uppercase">
                Zonas de atención
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link to="/zonas" className="font-semibold text-white hover:text-[#D4BA9A]">
                    Todas las zonas
                  </Link>
                </li>
                {cliente.zonas.items.map((z) => (
                  <li key={z.slug}>
                    <Link to={`/zonas/${z.slug}`} className="hover:text-white">
                      {cliente.marca.rubro} en {z.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Site Navigation */}
            <div className="md:col-span-2">
              <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#D4BA9A] uppercase">
                Sitio
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link to="/" className="hover:text-white">
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link to="/turnos" className="hover:text-white">
                    {cliente.agenda.etiquetaNav}
                  </Link>
                </li>
                <li>
                  <Link to="/resenas" className="hover:text-white">
                    Reseñas y calificar
                  </Link>
                </li>
                <li>
                  <a
                    href={cliente.contacto.googleReviewsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    Ficha en Google
                  </a>
                </li>
                <li>
                  <a
                    href={cliente.contacto.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[0.72rem] text-[#FAF8F5]/55 md:flex-row">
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
