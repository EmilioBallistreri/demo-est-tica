import React from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';
import { TurneroWidget } from './TurneroWidget';

interface HeroSectionProps {
  selectedService: string;
}

const TRUST_ICONS = [Award, ShieldCheck, Clock];

export const HeroSection: React.FC<HeroSectionProps> = ({ selectedService }) => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg)] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition, CTA, 3 trust indicators & main image */}
          <div className="min-w-0 lg:col-span-7">
            <p className="kicker">{cliente.hero.kicker}</p>

            <h1 className="mt-3 font-serif text-[2.25rem] leading-[1.08] font-semibold text-[var(--color-text)] sm:text-[3rem] lg:text-[3.35rem]">
              {cliente.hero.h1}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-[1.05rem]">
              {cliente.hero.bajada}
            </p>

            {/* Primary & secondary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--color-whatsapp-hover)]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                {cliente.hero.ctaPrincipal}
              </a>
              <Link
                to="/servicios"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-6 py-3.5 text-sm font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
              >
                {cliente.hero.ctaSecundario}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/turnos"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--color-accent-hover)] underline underline-offset-4 hover:text-[var(--color-text)] sm:ml-1"
              >
                <Calendar className="h-3.5 w-3.5" />
                Ver calendario completo
              </Link>
            </div>

            {/* 3 Quick Trust Data Points */}
            <div className="mt-7 grid grid-cols-1 gap-3 border-y border-[var(--color-border)] py-4 sm:grid-cols-3 sm:gap-4">
              {cliente.hero.datosConfianza.slice(0, 3).map((dato, idx) => {
                const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
                return (
                  <div key={dato.etiqueta} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-accent-hover)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--color-text)]">{dato.valor}</p>
                      <p className="truncate text-xs text-[var(--color-text-muted)]">
                        {dato.detalle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clean Main Visual (Eager load, high priority) */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <img
                src={cliente.hero.imagenPrincipal}
                alt={cliente.hero.imagenAlt}
                fetchPriority="high"
                className="aspect-[16/9] w-full object-cover object-center sm:aspect-[16/8]"
              />
            </div>
          </div>

          {/* Right column: Interactive Turnero / Agenda de Visita */}
          <div id="turno-rapido" className="min-w-0 lg:col-span-5 lg:sticky lg:top-24">
            <TurneroWidget variant="compact" initialService={selectedService} />
          </div>
        </div>
      </div>
    </section>
  );
};
