import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Sparkles } from 'lucide-react';
import { applyRouteSeo, cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';

interface NotFoundPageProps {
  pathname: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ pathname }) => {
  useEffect(() => {
    applyRouteSeo({
      title: `Página no encontrada | ${cliente.marca.nombre}`,
      description: `La página solicitada no existe en ${cliente.marca.nombre}. Explorá nuestros servicios, zonas o sacá tu turno online.`,
      path: pathname,
      robots: 'noindex, follow',
    });
  }, [pathname]);

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-28">
      <p className="kicker">Error 404</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[var(--color-text)] sm:text-5xl">
        No encontramos esta página
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
        La dirección que ingresaste puede haber cambiado o ya no estar disponible. Elegí una de las
        secciones principales para continuar:
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-xs font-semibold tracking-[0.1em] text-white uppercase hover:bg-[var(--color-accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Ir al inicio
        </Link>
        <Link
          to="/servicios"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
        >
          <Sparkles className="h-4 w-4 text-[var(--color-accent-hover)]" />
          Ver servicios
        </Link>
        <Link
          to="/zonas"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
        >
          <MapPin className="h-4 w-4 text-[var(--color-accent-hover)]" />
          Ver zonas
        </Link>
        <Link
          to="/turnos"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
        >
          <Calendar className="h-4 w-4 text-[var(--color-accent-hover)]" />
          {cliente.agenda.etiquetaNav}
        </Link>
      </div>
    </section>
  );
};
