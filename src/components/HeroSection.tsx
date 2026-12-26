import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
  Award,
} from 'lucide-react';
import { buildWhatsAppUrl, cliente } from '../config/applyClientConfig';

interface HeroSectionProps {
  selectedService: string;
}

const TRUST_ICONS = [Award, ShieldCheck, Clock];

export const HeroSection: React.FC<HeroSectionProps> = ({ selectedService }) => {
  const defaultService = cliente.servicios.items[0]?.nombre || 'Consulta de evaluación';
  const [nombre, setNombre] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [servicio, setServicio] = useState(selectedService || defaultService);
  const [diaHorario, setDiaHorario] = useState(
    cliente.hero.formulario.franjasHorarias[0] || 'Mañana'
  );
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setServicio(selectedService);
      setSubmittedUrl(null);
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mensaje = [
      `Hola ${cliente.marca.nombre}, quiero pedir un turno.`,
      `• Nombre: ${nombre.trim()}`,
      `• WhatsApp: ${whatsapp.trim()}`,
      `• Servicio: ${servicio}`,
      `• Día / Horario preferido: ${diaHorario}`,
    ].join('\n');

    const url = buildWhatsAppUrl(mensaje);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const primaryCtaHref = cliente.contacto.turneroUrl || buildWhatsAppUrl();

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
                href={primaryCtaHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--color-whatsapp-hover)]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                {cliente.hero.ctaPrincipal}
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-6 py-3.5 text-sm font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
              >
                {cliente.hero.ctaSecundario}
                <ArrowRight className="h-4 w-4" />
              </a>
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

          {/* Right column: Fast Booking Form -> WhatsApp */}
          <div id="turno-rapido" className="min-w-0 lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-[0_20px_45px_-28px_rgba(30,27,24,0.22)] sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
                <Calendar className="h-3.5 w-3.5" />
                Reserva rápida
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--color-text)]">
                {cliente.hero.formulario.titulo}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                {cliente.hero.formulario.subtitulo}
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="turno-nombre"
                    className="mb-1.5 block text-xs font-semibold text-[var(--color-text)]"
                  >
                    Nombre y apellido *
                  </label>
                  <input
                    id="turno-nombre"
                    type="text"
                    required
                    autoComplete="name"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Sofía Martínez"
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70 outline-none transition-colors focus:border-[var(--color-accent)] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="turno-whatsapp"
                    className="mb-1.5 block text-xs font-semibold text-[var(--color-text)]"
                  >
                    Tu WhatsApp *
                  </label>
                  <input
                    id="turno-whatsapp"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Ej. 11 5555-1234"
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70 outline-none transition-colors focus:border-[var(--color-accent)] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="turno-servicio"
                    className="mb-1.5 block text-xs font-semibold text-[var(--color-text)]"
                  >
                    Servicio de interés *
                  </label>
                  <select
                    id="turno-servicio"
                    value={servicio}
                    onChange={(e) => setServicio(e.target.value)}
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)] focus:bg-white"
                  >
                    <option value="Evaluación diagnóstica general">
                      Evaluación diagnóstica general
                    </option>
                    {cliente.servicios.items.map((item) => (
                      <option key={item.id} value={item.nombre}>
                        {item.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="turno-horario"
                    className="mb-1.5 block text-xs font-semibold text-[var(--color-text)]"
                  >
                    Día / Horario preferido *
                  </label>
                  <select
                    id="turno-horario"
                    value={diaHorario}
                    onChange={(e) => setDiaHorario(e.target.value)}
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)] focus:bg-white"
                  >
                    {cliente.hero.formulario.franjasHorarias.map((franja) => (
                      <option key={franja} value={franja}>
                        {franja}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {cliente.hero.formulario.boton}
                </button>
              </form>

              {submittedUrl && (
                <div className="mt-4 rounded-xl border border-[#1F5E3B]/25 bg-[#1F5E3B]/8 p-3.5 text-xs text-[var(--color-text)]">
                  <p className="flex items-center gap-1.5 font-semibold text-[#1F5E3B]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Mensaje preparado para WhatsApp
                  </p>
                  <p className="mt-1 text-[var(--color-text-muted)]">
                    Si no se abrió automáticamente,{' '}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[var(--color-text)] underline"
                    >
                      tocá acá para enviar tu consulta
                    </a>
                    .
                  </p>
                </div>
              )}

              <p className="mt-4 text-center text-xs text-[var(--color-text-muted)]">
                Atención directa en {cliente.marca.zona} · Sin compromiso
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
