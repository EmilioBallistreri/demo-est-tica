import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { applyRouteSeo, buildWhatsAppUrl, cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';

interface ServicesPageProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenBooking }) => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(cliente.servicios.items.map((item) => item.categoria)));
    return unique.length > 1 ? ['Todos', ...unique] : [];
  }, []);

  const [activeCategory, setActiveCategory] = useState('Todos');

  useEffect(() => {
    const baseUrl = cliente.seo.url.replace(/\/$/, '');
    applyRouteSeo({
      title: `Servicios | ${cliente.marca.nombre} — ${cliente.marca.rubro} en ${cliente.marca.zona}`,
      description: cliente.servicios.subtituloPagina,
      path: '/servicios',
      extraSchema: [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${baseUrl}/servicios` },
          ],
        },
        {
          '@type': 'ItemList',
          name: cliente.servicios.tituloPagina,
          itemListElement: cliente.servicios.items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.nombre,
            url: `${baseUrl}/servicios/${item.slug}`,
          })),
        },
      ],
    });
  }, []);

  const visibleServices = useMemo(() => {
    if (activeCategory === 'Todos') return cliente.servicios.items;
    return cliente.servicios.items.filter((item) => item.categoria === activeCategory);
  }, [activeCategory]);

  const isVisita = cliente.agenda.modo === 'visita';

  return (
    <div className="bg-[var(--color-bg)]">
      {/* Page Hero */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
            <Link to="/" className="hover:text-[var(--color-text)]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[var(--color-text)]">Servicios</span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="kicker">{cliente.servicios.kicker} · {cliente.marca.zona}</p>
              <h1 className="mt-2 font-serif text-4xl leading-tight font-semibold text-[var(--color-text)] sm:text-5xl">
                {cliente.servicios.tituloPagina}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-text-muted)]">
                {cliente.servicios.subtituloPagina}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/turnos"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                <Calendar className="h-4 w-4" />
                {cliente.agenda.ctaBoton}
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hola ${cliente.marca.nombre}, quiero asesoramiento para elegir el tratamiento indicado.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3.5 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--color-whatsapp)]" />
                Asesoramiento por WhatsApp
              </a>
            </div>
          </div>

          {categories.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="border-b border-[var(--color-border)] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="grid overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm lg:grid-cols-12"
              >
                <Link
                  to={`/servicios/${service.slug}`}
                  className="relative block overflow-hidden bg-[var(--color-surface)] lg:col-span-4"
                >
                  <img
                    src={service.imagen}
                    alt={`${service.nombre} en ${cliente.marca.zona}`}
                    loading="lazy"
                    className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 lg:h-full"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[var(--color-bg)]/95 px-3 py-1 text-[0.68rem] font-semibold tracking-wider text-[var(--color-text)] uppercase">
                    {service.categoria}
                  </span>
                </Link>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-muted)]">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface)] px-3 py-1 font-medium text-[var(--color-text)]">
                        <Clock className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                        {service.duracion}
                      </span>
                      <span className="rounded-full bg-[var(--color-surface)] px-3 py-1">
                        {service.sesiones}
                      </span>
                      <span className="rounded-full bg-[var(--color-surface)] px-3 py-1">
                        {service.recuperacion}
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-3xl font-semibold text-[var(--color-text)]">
                      <Link
                        to={`/servicios/${service.slug}`}
                        className="hover:text-[var(--color-accent-hover)]"
                      >
                        {service.nombre}
                      </Link>
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                      {service.descripcionCompleta}
                    </p>

                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {service.beneficios.slice(0, 4).map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs text-[var(--color-text)] sm:text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-5">
                    <Link
                      to={`/servicios/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-hover)] hover:text-[var(--color-text)] sm:text-sm"
                    >
                      <Sparkles className="h-4 w-4" />
                      Ver página exclusiva de {service.nombre}
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenBooking(service.nombre)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        {isVisita ? 'Agendar visita' : 'Reservar turno'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Internal Linking to Zones */}
      <section className="bg-[var(--color-surface)] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="kicker">Cobertura local</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
                Zonas desde donde nos eligen para estos tratamientos
              </h2>
            </div>
            <Link
              to="/zonas"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-hover)] underline underline-offset-4 hover:text-[var(--color-text)]"
            >
              Ver todas las zonas
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {cliente.zonas.items.map((z) => (
              <Link
                key={z.slug}
                to={`/zonas/${z.slug}`}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-2 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                {z.nombre} · {z.tiempoViaje}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
