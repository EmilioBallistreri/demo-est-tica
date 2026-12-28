import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  HelpCircle,
  MapPin,
  Navigation,
} from 'lucide-react';
import { applyRouteSeo, cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';
import { TurneroWidget } from '../components/TurneroWidget';

interface ZoneDetailPageProps {
  slug: string;
  onOpenBooking: (serviceName?: string, zoneName?: string) => void;
}

export const ZoneDetailPage: React.FC<ZoneDetailPageProps> = ({ slug, onOpenBooking }) => {
  const zona = cliente.zonas.items.find((z) => z.slug === slug);
  const isVisita = cliente.agenda.modo === 'visita';

  useEffect(() => {
    if (!zona) {
      applyRouteSeo({
        title: `Zona no encontrada | ${cliente.marca.nombre}`,
        description: `Conocé todas las zonas de atención de ${cliente.marca.nombre}.`,
        path: `/zonas/${slug}`,
        robots: 'noindex, follow',
      });
      return;
    }
    const baseUrl = cliente.seo.url.replace(/\/$/, '');
    applyRouteSeo({
      title: `${cliente.marca.rubro} en ${zona.nombre} | ${cliente.marca.nombre}`,
      description: `${zona.descripcionSeo} Reservá turno online en ${cliente.marca.nombre}.`,
      path: `/zonas/${zona.slug}`,
      extraSchema: [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Zonas', item: `${baseUrl}/zonas` },
            {
              '@type': 'ListItem',
              position: 3,
              name: zona.nombre,
              item: `${baseUrl}/zonas/${zona.slug}`,
            },
          ],
        },
        ...(zona.preguntas.length > 0
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: zona.preguntas.map((q) => ({
                  '@type': 'Question',
                  name: q.pregunta,
                  acceptedAnswer: { '@type': 'Answer', text: q.respuesta },
                })),
              },
            ]
          : []),
      ],
    });
  }, [zona, slug]);

  if (!zona) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl font-semibold text-[var(--color-text)]">
          Zona no encontrada
        </h1>
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">
          Consultá todas nuestras zonas de atención y cobertura.
        </p>
        <Link
          to="/zonas"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-xs font-semibold text-white uppercase"
        >
          <ArrowLeft className="h-4 w-4" />
          Ver todas las zonas
        </Link>
      </section>
    );
  }

  const featuredServices = cliente.servicios.items.filter((s) =>
    zona.serviciosDestacados.includes(s.slug)
  );
  const servicesToList =
    featuredServices.length > 0 ? featuredServices : cliente.servicios.items.slice(0, 3);
  const otherZones = cliente.zonas.items.filter((z) => z.slug !== zona.slug);

  return (
    <div className="bg-[var(--color-bg)]">
      {/* Breadcrumb + Zone Hero + Inline Turnero */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
            <Link to="/" className="hover:text-[var(--color-text)]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/zonas" className="hover:text-[var(--color-text)]">
              Zonas
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[var(--color-text)]">{zona.nombre}</span>
          </nav>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-[var(--color-accent-hover)] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                {zona.tipo}
              </span>

              <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold text-[var(--color-text)] sm:text-5xl">
                {cliente.marca.rubro} cerca de {zona.nombre}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[var(--color-text-muted)]">
                {zona.descripcionSeo}
              </p>

              {/* Access & proximity card */}
              <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--color-accent-hover)] uppercase">
                    <Navigation className="h-4 w-4" />
                    {isVisita ? `Cobertura en ${zona.nombre}` : `Cómo llegar desde ${zona.nombre}`}
                  </p>
                  <span className="rounded-full bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-text)]">
                    {zona.tiempoViaje}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {zona.accesos.map((acceso) => (
                    <li key={acceso} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
                      <span>{acceso}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-text-muted)]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-text)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                    {cliente.ubicacion.direccion}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                    {cliente.ubicacion.horarios
                      .filter((h) => h.horas.toLowerCase() !== 'cerrado')
                      .map((h) => `${h.dias} ${h.horas}`)
                      .join(' · ')}
                  </span>
                </div>
              </div>

              {/* Zone FAQs */}
              {zona.preguntas.length > 0 && (
                <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
                  <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[var(--color-text)]">
                    <HelpCircle className="h-5 w-5 text-[var(--color-accent-hover)]" />
                    Preguntas frecuentes en {zona.nombre}
                  </h2>
                  <div className="mt-4 divide-y divide-[var(--color-border)]">
                    {zona.preguntas.map((faq) => (
                      <div key={faq.pregunta} className="py-3.5 first:pt-0 last:pb-0">
                        <h3 className="font-sans text-sm font-semibold text-[var(--color-text)]">
                          {faq.pregunta}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                          {faq.respuesta}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Turnero */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <TurneroWidget variant="compact" initialZone={zona.nombre} />
            </div>
          </div>
        </div>
      </section>

      {/* Most requested services in this zone */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="kicker">Tratamientos disponibles</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[var(--color-text)]">
                Servicios más elegidos por pacientes de {zona.nombre}
              </h2>
            </div>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-hover)] hover:text-[var(--color-text)]"
            >
              Ver todos los servicios
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {servicesToList.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5"
              >
                <div>
                  <span className="text-[0.68rem] font-semibold tracking-wider text-[var(--color-accent-hover)] uppercase">
                    {service.categoria} · {service.duracion}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--color-text)]">
                    <Link
                      to={`/servicios/${service.slug}`}
                      className="hover:text-[var(--color-accent-hover)]"
                    >
                      {service.nombre}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    {service.descripcion}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
                  <Link
                    to={`/servicios/${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-hover)]"
                  >
                    Ver servicio
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.nombre, zona.nombre)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--color-accent-hover)]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    {isVisita ? 'Visitar' : 'Reservar'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Other zones internal linking */}
      <section className="bg-[var(--color-surface)] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="kicker">Otras zonas cercanas</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {otherZones.map((z) => (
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
