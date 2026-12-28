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
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { applyRouteSeo, buildWhatsAppUrl, cliente } from '../config/applyClientConfig';
import { Link } from '../lib/router';
import { TurneroWidget } from '../components/TurneroWidget';

interface ServiceDetailPageProps {
  slug: string;
  onOpenBooking: (serviceName?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug, onOpenBooking }) => {
  const service = cliente.servicios.items.find((item) => item.slug === slug);

  useEffect(() => {
    if (!service) {
      applyRouteSeo({
        title: `Servicio no encontrado | ${cliente.marca.nombre}`,
        description: `Explorá todos los tratamientos disponibles en ${cliente.marca.nombre}.`,
        path: `/servicios/${slug}`,
        robots: 'noindex, follow',
      });
      return;
    }
    const baseUrl = cliente.seo.url.replace(/\/$/, '');
    applyRouteSeo({
      title: `${service.nombre} en ${cliente.marca.zona} | ${cliente.marca.nombre}`,
      description: `${service.descripcion} Duración: ${service.duracion}. Reservá turno online en ${cliente.marca.nombre}, ${cliente.marca.zona}.`,
      path: `/servicios/${service.slug}`,
      ogImage: service.imagen,
      extraSchema: [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${baseUrl}/servicios` },
            {
              '@type': 'ListItem',
              position: 3,
              name: service.nombre,
              item: `${baseUrl}/servicios/${service.slug}`,
            },
          ],
        },
        {
          '@type': 'Service',
          name: service.nombre,
          serviceType: service.categoria,
          description: service.descripcionCompleta,
          areaServed: cliente.zonas.items.map((z) => z.nombre),
          provider: { '@id': `${baseUrl}/#organization` },
        },
        ...(service.preguntas.length > 0
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: service.preguntas.map((q) => ({
                  '@type': 'Question',
                  name: q.pregunta,
                  acceptedAnswer: { '@type': 'Answer', text: q.respuesta },
                })),
              },
            ]
          : []),
      ],
    });
  }, [service, slug]);

  if (!service) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl font-semibold text-[var(--color-text)]">
          Servicio no encontrado
        </h1>
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">
          El tratamiento que buscás no está disponible o cambió de dirección.
        </p>
        <Link
          to="/servicios"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-xs font-semibold text-white uppercase"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a todos los servicios
        </Link>
      </section>
    );
  }

  const related = cliente.servicios.items.filter((item) => item.slug !== service.slug).slice(0, 3);
  const isVisita = cliente.agenda.modo === 'visita';

  return (
    <div className="bg-[var(--color-bg)]">
      {/* Top Breadcrumb + Hero Split with Inline Turnero */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
            <Link to="/" className="hover:text-[var(--color-text)]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/servicios" className="hover:text-[var(--color-text)]">
              Servicios
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[var(--color-text)]">{service.nombre}</span>
          </nav>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-[var(--color-accent-hover)] uppercase">
                {service.categoria} · {cliente.marca.zona}
              </span>

              <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold text-[var(--color-text)] sm:text-5xl">
                {service.nombre} en {cliente.marca.zona}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[var(--color-text-muted)]">
                {service.descripcionCompleta}
              </p>

              {/* Key Specs */}
              <div className="mt-6 grid gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:grid-cols-3">
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
                    Duración
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-text)]">
                    <Clock className="h-4 w-4 text-[var(--color-accent-hover)]" />
                    {service.duracion}
                  </p>
                </div>
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
                    Frecuencia sugerida
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-text)]">
                    {service.sesiones}
                  </p>
                </div>
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
                    Recuperación
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-text)]">
                    {service.recuperacion}
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--color-border)]">
                <img
                  src={service.imagen}
                  alt={`${service.nombre} en ${cliente.marca.nombre}`}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              {/* Benefits */}
              <div className="mt-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
                <h2 className="font-serif text-2xl font-semibold text-[var(--color-text)]">
                  Beneficios principales del protocolo
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {service.beneficios.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl bg-[var(--color-surface)] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--color-accent-hover)] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    ¿Para quién está indicado?
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                    {service.idealPara}
                  </p>
                </div>
              </div>

              {/* Per-service FAQs */}
              {service.preguntas.length > 0 && (
                <div className="mt-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
                  <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[var(--color-text)]">
                    <HelpCircle className="h-5 w-5 text-[var(--color-accent-hover)]" />
                    Preguntas frecuentes sobre {service.nombre}
                  </h2>
                  <div className="mt-4 divide-y divide-[var(--color-border)]">
                    {service.preguntas.map((faq) => (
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

            {/* Right Sticky Column: Pre-selected Turnero */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <TurneroWidget variant="compact" initialService={service.nombre} />

              <div className="mt-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5">
                <p className="text-xs font-semibold text-[var(--color-text)]">
                  ¿Tenés dudas antes de reservar?
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  Escribinos directo por WhatsApp y te orientamos sobre {service.nombre}.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hola ${cliente.marca.nombre}, tengo una consulta sobre "${service.nombre}".`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--color-whatsapp-hover)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Zones Linking */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="kicker">Zonas de cobertura</p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
            Realizá {service.nombre} cerca de tu barrio
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {cliente.zonas.items.map((z) => (
              <Link
                key={z.slug}
                to={`/zonas/${z.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-2 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                {z.nombre}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[var(--color-surface)] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-3xl font-semibold text-[var(--color-text)]">
              Otros tratamientos relacionados
            </h2>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-hover)] hover:text-[var(--color-text)]"
            >
              Ver todos
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5"
              >
                <div>
                  <span className="text-[0.68rem] font-semibold tracking-wider text-[var(--color-accent-hover)] uppercase">
                    {item.categoria} · {item.duracion}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--color-text)]">
                    <Link to={`/servicios/${item.slug}`} className="hover:text-[var(--color-accent-hover)]">
                      {item.nombre}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">{item.descripcion}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
                  <Link
                    to={`/servicios/${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-hover)]"
                  >
                    Ver detalle
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(item.nombre)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--color-accent-hover)]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    {isVisita ? 'Visitar' : 'Turno'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
