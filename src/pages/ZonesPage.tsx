import React, { useEffect } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
} from 'lucide-react';
import { applyRouteSeo, cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';

interface ZonesPageProps {
  onOpenBooking: (serviceName?: string, zoneName?: string) => void;
}

export const ZonesPage: React.FC<ZonesPageProps> = ({ onOpenBooking }) => {
  const isVisita = cliente.agenda.modo === 'visita';

  useEffect(() => {
    const baseUrl = cliente.seo.url.replace(/\/$/, '');
    applyRouteSeo({
      title: `Zonas de Atención | ${cliente.marca.nombre} en ${cliente.marca.ciudad}`,
      description: cliente.zonas.subtituloPagina,
      path: '/zonas',
      extraSchema: [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Zonas', item: `${baseUrl}/zonas` },
          ],
        },
        {
          '@type': 'ItemList',
          name: cliente.zonas.tituloPagina,
          itemListElement: cliente.zonas.items.map((z, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: z.nombre,
            url: `${baseUrl}/zonas/${z.slug}`,
          })),
        },
      ],
    });
  }, []);

  return (
    <div className="bg-[var(--color-bg)]">
      {/* Header */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
            <Link to="/" className="hover:text-[var(--color-text)]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[var(--color-text)]">Zonas de atención</span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="kicker">{cliente.zonas.kicker} · {cliente.marca.ciudad}</p>
              <h1 className="mt-2 font-serif text-4xl leading-tight font-semibold text-[var(--color-text)] sm:text-5xl">
                {cliente.zonas.tituloPagina}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-text-muted)]">
                {cliente.zonas.subtituloPagina}
              </p>
            </div>

            <Link
              to="/turnos"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <Calendar className="h-4 w-4" />
              {cliente.agenda.ctaBoton}
            </Link>
          </div>
        </div>
      </section>

      {/* Grid of Zones (Crece Local Local SEO model) */}
      <section className="border-b border-[var(--color-border)] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cliente.zonas.items.map((zona) => (
              <article
                key={zona.slug}
                className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface)] px-3 py-1 text-[0.68rem] font-semibold text-[var(--color-accent-hover)] uppercase">
                      <MapPin className="h-3 w-3" />
                      {zona.tipo}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-3xl font-semibold text-[var(--color-text)]">
                    <Link to={`/zonas/${zona.slug}`} className="hover:text-[var(--color-accent-hover)]">
                      {zona.nombre}
                    </Link>
                  </h2>

                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-muted)]">
                    <Navigation className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                    {zona.tiempoViaje}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {zona.descripcionCorta}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <Link
                    to={`/zonas/${zona.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-hover)] hover:text-[var(--color-text)]"
                  >
                    Ver info de {zona.nombre}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(undefined, zona.nombre)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    {isVisita ? 'Agendar visita' : 'Sacar turno'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Main Location & Map */}
      <section className="bg-[var(--color-surface)] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="kicker">Nuestra sede</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--color-text)]">
                  {cliente.ubicacion.titulo}
                </h2>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
                    <div>
                      <p className="font-semibold text-[var(--color-text)]">
                        {cliente.ubicacion.direccion}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                        {cliente.ubicacion.referencia}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
                    <div className="w-full space-y-1.5">
                      {cliente.ubicacion.horarios.map((h) => (
                        <div key={h.dias} className="flex justify-between gap-4 text-xs sm:text-sm">
                          <span className="font-medium text-[var(--color-text)]">{h.dias}</span>
                          <span className="text-[var(--color-text-muted)]">{h.horas}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={cliente.contacto.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
                >
                  Cómo llegar en Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] lg:col-span-7">
              <iframe
                title={`Mapa de ${cliente.marca.nombre}`}
                src={cliente.contacto.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 lg:h-full lg:min-h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
