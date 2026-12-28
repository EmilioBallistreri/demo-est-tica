import React from 'react';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';
import { SmartReviewWidget } from './SmartReviewWidget';

interface ReviewsSectionProps {
  showAllReviews?: boolean;
  hidePageLink?: boolean;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  showAllReviews = false,
  hidePageLink = false,
}) => {
  const reviewsToShow = showAllReviews
    ? cliente.resenas.items
    : cliente.resenas.items.slice(0, 3);

  return (
    <section
      id="resenas"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Compact Header + Google Score */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="kicker">Reseñas en Google</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--color-text)] sm:text-4xl">
              {cliente.resenas.titulo}
            </h2>
          </div>

          <div className="inline-flex items-center gap-3.5 self-start rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 md:self-auto">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-surface)] font-sans text-lg font-bold text-[var(--color-primary)]">
              G
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold text-[var(--color-text)]">
                  {cliente.resenas.calificacion}
                </span>
                <div
                  className="flex items-center text-[#B8860B]"
                  aria-label={`Calificación ${cliente.resenas.calificacion} de 5 estrellas`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[var(--color-text-muted)]">
                Basado en {cliente.resenas.cantidad} reseñas verificadas
              </p>
            </div>
          </div>
        </div>

        {/* Highlighted Reviews */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reviewsToShow.map((resena) => (
            <article
              key={resena.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#B8860B]">
                    {Array.from({ length: resena.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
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

        {/* Crece Local Smart Review Gate Widget */}
        {cliente.resenas.filtro.habilitado && (
          <div className="mt-8">
            <SmartReviewWidget compact />
          </div>
        )}

        {/* Secondary links */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={cliente.contacto.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3 text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            {cliente.resenas.ctaVerTodas}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          {!hidePageLink && (
            <Link
              to="/resenas"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--color-text)] underline underline-offset-4 hover:text-[var(--color-accent-hover)]"
            >
              Ver página de reseñas y calificar
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
