import React, { useEffect } from 'react';
import { ChevronRight, ExternalLink, Star } from 'lucide-react';
import { applyRouteSeo, cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';
import { SmartReviewWidget } from '../components/SmartReviewWidget';

export const ReviewsPage: React.FC = () => {
  useEffect(() => {
    const baseUrl = cliente.seo.url.replace(/\/$/, '');
    applyRouteSeo({
      title: `Reseñas y Opiniones | ${cliente.marca.nombre} en ${cliente.marca.zona}`,
      description: `Leé las ${cliente.resenas.cantidad} reseñas (${cliente.resenas.calificacion}★) de pacientes de ${cliente.marca.nombre} en Google y calificá tu experiencia.`,
      path: '/resenas',
      extraSchema: [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Reseñas', item: `${baseUrl}/resenas` },
          ],
        },
      ],
    });
  }, []);

  return (
    <div className="bg-[var(--color-bg)]">
      {/* Header + Featured Smart Review Funnel (shareable URL for WhatsApp!) */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
            <Link to="/" className="hover:text-[var(--color-text)]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[var(--color-text)]">Reseñas</span>
          </nav>

          <div className="mt-5 text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-1.5 text-xs font-semibold text-[var(--color-text)]">
              <span className="font-bold">G</span>
              <span>{cliente.resenas.calificacion}</span>
              <span className="flex items-center text-[#B8860B]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span className="text-[var(--color-text-muted)]">
                ({cliente.resenas.cantidad} reseñas)
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-[var(--color-text)] sm:text-5xl">
              Reseñas de {cliente.marca.nombre}
            </h1>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
              Valoramos cada opinión para mantener la excelencia médica y la calidad de atención en{' '}
              {cliente.marca.zona}.
            </p>
          </div>

          <div className="mt-8">
            <SmartReviewWidget />
          </div>
        </div>
      </section>

      {/* All Verified Patient Reviews */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="kicker">Experiencias verificadas</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[var(--color-text)]">
                {cliente.resenas.titulo}
              </h2>
            </div>

            <a
              href={cliente.contacto.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3 text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              {cliente.resenas.ctaVerTodas}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {cliente.resenas.items.map((resena) => (
              <article
                key={resena.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#B8860B]">
                      {Array.from({ length: resena.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[var(--color-text-muted)]">{resena.hace}</span>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[var(--color-text)]">
                    “{resena.texto}”
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--color-border)] pt-3.5">
                  <p className="text-sm font-semibold text-[var(--color-text)]">{resena.autor}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {resena.servicio}
                    {resena.zona ? ` · ${resena.zona}` : ''}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
