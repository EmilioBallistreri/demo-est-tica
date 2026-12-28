import React, { useEffect } from 'react';
import { ChevronRight, Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { applyRouteSeo, buildWhatsAppUrl, cliente } from '../config/applyClientConfig';
import { Link, useRouter } from '../lib/router';
import { TurneroWidget } from '../components/TurneroWidget';

export const TurnosPage: React.FC = () => {
  const { search } = useRouter();
  const params = new URLSearchParams(search);
  const preselectedService = params.get('servicio') || '';
  const preselectedZone = params.get('zona') || '';
  const isVisita = cliente.agenda.modo === 'visita';

  useEffect(() => {
    const baseUrl = cliente.seo.url.replace(/\/$/, '');
    applyRouteSeo({
      title: `${cliente.agenda.etiquetaNav} Online | ${cliente.marca.nombre} en ${cliente.marca.zona}`,
      description: cliente.agenda.subtitulo,
      path: '/turnos',
      extraSchema: [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: cliente.agenda.etiquetaNav,
              item: `${baseUrl}/turnos`,
            },
          ],
        },
      ],
    });
  }, []);

  return (
    <div className="bg-[var(--color-bg)]">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
            <Link to="/" className="hover:text-[var(--color-text)]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[var(--color-text)]">
              {cliente.agenda.etiquetaNav}
            </span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <p className="kicker">
              {isVisita ? 'Agenda de visita a domicilio' : 'Turnero online'} · {cliente.marca.zona}
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-tight font-semibold text-[var(--color-text)] sm:text-5xl">
              {cliente.agenda.titulo}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-text-muted)]">
              {cliente.agenda.subtitulo}
            </p>
          </div>

          <div className="mt-8">
            <TurneroWidget
              variant="full"
              initialService={preselectedService}
              initialZone={preselectedZone}
            />
          </div>

          {/* Reassurance Bar */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
              <div className="text-xs">
                <p className="font-semibold text-[var(--color-text)]">
                  {isVisita ? 'Zonas de cobertura' : 'Sede de atención'}
                </p>
                <p className="mt-0.5 text-[var(--color-text-muted)]">
                  {cliente.ubicacion.direccion}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
              <div className="text-xs">
                <p className="font-semibold text-[var(--color-text)]">Horarios de atención</p>
                <p className="mt-0.5 text-[var(--color-text-muted)]">
                  {cliente.ubicacion.horarios.slice(0, 2).map((h) => `${h.dias}: ${h.horas}`).join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
              <div className="text-xs">
                <p className="font-semibold text-[var(--color-text)]">¿Preferís coordinar por chat?</p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-semibold text-[var(--color-whatsapp)] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
