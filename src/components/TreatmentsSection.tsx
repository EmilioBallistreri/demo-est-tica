import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowUpRight, Search, Sparkles } from 'lucide-react';
import {
  CATEGORY_META,
  TREATMENTS,
  Treatment,
  TreatmentCategory,
} from '../data/clinicData';

interface TreatmentsSectionProps {
  onSelectTreatment: (treatment: Treatment) => void;
  onOpenBooking: (preselectedTreatment?: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  onSelectTreatment,
  onOpenBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<'todos' | TreatmentCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTreatments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TREATMENTS.filter((item) => {
      const matchesCat = activeCategory === 'todos' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const currentMeta = CATEGORY_META.find((c) => c.id === activeCategory);

  return (
    <section id="tratamientos" className="bg-[#FAF8F5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="editorial-kicker">Especialidades &amp; Protocolos</p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-normal text-[#1E1B18] sm:text-4xl lg:text-[3rem]">
              Tratamientos diseñados con <span className="italic text-[#826646]">precisión clínica</span>
            </h2>
            <p className="mt-4 text-[0.96rem] leading-relaxed font-light text-[#5E564E]">
              {currentMeta?.description}
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8C8379]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar tratamiento..."
              aria-label="Buscar tratamiento"
              className="w-full rounded-full border border-[#DDD4C7] bg-white py-2.5 pr-4 pl-11 text-sm text-[#1E1B18] placeholder-[#8C8379] outline-none transition-colors focus:border-[#9E7F5B]"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-9 flex flex-wrap items-center gap-2.5 border-b border-[#E3DBD0] pb-6">
          {CATEGORY_META.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-[0.76rem] font-medium tracking-[0.1em] uppercase transition-all ${
                  isActive
                    ? 'bg-[#1E1B18] text-[#FAF8F5] shadow-sm'
                    : 'border border-[#E3DBD0] bg-white text-[#5E564E] hover:border-[#9E7F5B] hover:text-[#1E1B18]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Treatments Grid */}
        {filteredTreatments.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#E3DBD0] bg-white p-12 text-center">
            <p className="font-serif text-2xl text-[#1E1B18]">
              No encontramos tratamientos con "{searchQuery}"
            </p>
            <p className="mt-2 text-sm text-[#625A52]">
              Probá con otra palabra clave o consultanos directamente por tu caso particular.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('todos');
              }}
              className="mt-5 cursor-pointer rounded-full border border-[#1E1B18] px-5 py-2 text-xs font-medium tracking-widest uppercase hover:bg-[#1E1B18] hover:text-white"
            >
              Ver todos los protocolos
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTreatments.map((treatment) => (
              <motion.article
                key={treatment.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => onSelectTreatment(treatment)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E3DBD0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C6AD8F] hover:shadow-[0_18px_40px_-20px_rgba(30,27,24,0.16)]"
              >
                {/* Image */}
                <div className="relative overflow-hidden bg-[#ECE5DB]">
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FAF8F5]/92 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.16em] text-[#1E1B18] uppercase backdrop-blur-sm">
                    {treatment.categoryLabel}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-[1.45rem] leading-snug font-medium text-[#1E1B18] transition-colors group-hover:text-[#826646]">
                    {treatment.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-wide text-[#9E7F5B]">
                    {treatment.tagline}
                  </p>
                  <p className="mt-3 flex-1 text-[0.86rem] leading-relaxed font-light text-[#5E564E]">
                    {treatment.shortDescription}
                  </p>

                  {/* Footer Meta */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#EFE9E0] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#625A52]">
                      <Clock className="h-3.5 w-3.5 text-[#9E7F5B]" />
                      {treatment.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[0.74rem] font-semibold tracking-[0.12em] text-[#1E1B18] uppercase transition-colors group-hover:text-[#9E7F5B]">
                      Ver protocolo
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Consultation Guidance Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E3DBD0] bg-[#F2EDE6] p-8 md:flex-row md:items-center lg:px-10">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1E1B18] text-[#C6AD8F]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#1E1B18]">
                ¿No sabés qué tratamiento es el indicado para tu piel?
              </h3>
              <p className="mt-1 text-sm font-light text-[#5E564E]">
                Coordiná una evaluación diagnóstica personalizada y diseñamos un plan médico acorde a
                tus objetivos.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking('Evaluación Médica Diagnóstica')}
            className="shrink-0 cursor-pointer rounded-full bg-[#1E1B18] px-6 py-3.5 text-[0.75rem] font-medium tracking-[0.14em] text-[#FAF8F5] uppercase transition-colors hover:bg-[#9E7F5B]"
          >
            Agendar Evaluación
          </button>
        </div>
      </div>
    </section>
  );
};
