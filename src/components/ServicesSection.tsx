import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, cliente } from '../config/applyClientConfig';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(cliente.servicios.items.map((item) => item.categoria)));
    return unique.length > 1 ? ['Todos', ...unique] : [];
  }, []);

  const [activeCategory, setActiveCategory] = useState('Todos');

  const visibleServices = useMemo(() => {
    if (activeCategory === 'Todos') return cliente.servicios.items;
    return cliente.servicios.items.filter((item) => item.categoria === activeCategory);
  }, [activeCategory]);

  const handleBookService = (serviceName: string) => {
    onSelectService(serviceName);
    const formEl = document.getElementById('turno-rapido');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="servicios"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="kicker">{cliente.servicios.kicker}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--color-text)] sm:text-4xl">
              {cliente.servicios.titulo}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
              {cliente.servicios.subtitulo}
            </p>
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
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

        {/* Concise Scannable Service Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] transition-shadow hover:shadow-md"
            >
              <div className="relative overflow-hidden bg-[var(--color-surface)]">
                <img
                  src={service.imagen}
                  alt={service.nombre}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[var(--color-bg)]/95 px-3 py-1 text-[0.68rem] font-semibold tracking-wider text-[var(--color-text)] uppercase">
                  {service.categoria}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-2xl leading-snug font-semibold text-[var(--color-text)]">
                    {service.nombre}
                  </h3>
                </div>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {service.descripcion}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                    {service.duracion}
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Hola ${cliente.marca.nombre}, quiero consultar por "${service.nombre}".`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Consultar ${service.nombre} por WhatsApp`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-whatsapp)] transition-colors hover:border-[var(--color-whatsapp)] hover:bg-[var(--color-whatsapp)] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleBookService(service.nombre)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                    >
                      Pedí turno
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
