import React from 'react';
import { ArrowRight, Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';

export const GalleryLocationSection: React.FC = () => {
  const fotos = cliente.galeria.fotos.slice(0, 6);

  return (
    <section
      id="ubicacion"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Brief Gallery */}
        <div>
          <p className="kicker">{cliente.galeria.kicker}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--color-text)] sm:text-4xl">
            {cliente.galeria.titulo}
          </h2>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {fotos.map((foto, idx) => (
              <figure
                key={`${foto.src}-${idx}`}
                className={`group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] ${
                  idx === 0 ? 'col-span-2 lg:col-span-2 lg:row-span-1' : ''
                }`}
              >
                <img
                  src={foto.src}
                  alt={foto.alt}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {foto.etiqueta && (
                  <figcaption className="absolute right-2.5 bottom-2.5 left-2.5 rounded-lg bg-[#1E1B18]/78 px-2.5 py-1 text-[0.7rem] font-medium text-white backdrop-blur-sm">
                    {foto.etiqueta}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>

        {/* Location, Map, Hours & Clickable SEO Zones */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="kicker">{cliente.ubicacion.kicker}</p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[var(--color-text)]">
                {cliente.ubicacion.titulo}
              </h3>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
                  <div>
                    <p className="font-semibold text-[var(--color-text)]">
                      {cliente.ubicacion.direccion}
                    </p>
                    {cliente.ubicacion.referencia && (
                      <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                        {cliente.ubicacion.referencia}
                      </p>
                    )}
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

              {/* Service Areas / Barrios linking to dedicated SEO pages */}
              <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--color-text)] uppercase">
                    <Navigation className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                    Zonas de atención
                  </p>
                  <Link
                    to="/zonas"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-hover)] hover:text-[var(--color-text)]"
                  >
                    Ver todas
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cliente.zonas.items.map((zona) => (
                    <Link
                      key={zona.slug}
                      to={`/zonas/${zona.slug}`}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                    >
                      {zona.nombre}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              <a
                href={cliente.contacto.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                Cómo llegar en Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/zonas"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-3 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
              >
                Explorar página de zonas y accesos
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] lg:col-span-7">
            <iframe
              title={`Mapa de ${cliente.marca.nombre} en ${cliente.marca.zona}`}
              src={cliente.contacto.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 sm:h-[400px] lg:h-full lg:min-h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
