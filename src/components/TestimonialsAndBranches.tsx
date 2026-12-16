import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Phone, Check, ExternalLink, Calendar } from 'lucide-react';
import { BRANCHES, TESTIMONIALS } from '../data/clinicData';

interface TestimonialsAndBranchesProps {
  onOpenBooking: (preselectedTreatment?: string, preselectedBranch?: string) => void;
}

export const TestimonialsAndBranches: React.FC<TestimonialsAndBranchesProps> = ({
  onOpenBooking,
}) => {
  const [activeBranchId, setActiveBranchId] = useState(BRANCHES[0].id);
  const currentBranch = BRANCHES.find((b) => b.id === activeBranchId) ?? BRANCHES[0];

  return (
    <>
      {/* Testimonials Band */}
      <section className="bg-[#F2EDE6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="editorial-kicker">Experiencia de Pacientes</p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-normal text-[#1E1B18] sm:text-4xl">
                La confianza construida en cada consulta
              </h2>
            </div>
            <p className="text-xs tracking-[0.14em] text-[#625A52] uppercase">
              Valoración promedio 4.9 / 5 en reseñas verificadas
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-[#E3DBD0] bg-[#FAF8F5] p-7"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#9E7F5B]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 font-serif text-[1.15rem] leading-relaxed italic text-[#2A2622]">
                    “{t.quote}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#E6DFD5] pt-4">
                  <p className="text-sm font-semibold text-[#1E1B18]">{t.patient}</p>
                  <p className="mt-0.5 text-xs text-[#625A52]">
                    {t.treatment} · {t.branch}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Branches / Sedes Section */}
      <section id="sedes" className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="editorial-kicker">Nuestras Sedes</p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-normal text-[#1E1B18] sm:text-4xl lg:text-[2.85rem]">
                Dos espacios exclusivos pensados para tu{' '}
                <span className="italic text-[#826646]">comodidad</span>
              </h2>
            </div>

            {/* Branch Switcher */}
            <div className="inline-flex rounded-full border border-[#DDD4C7] bg-white p-1.5">
              {BRANCHES.map((branch) => {
                const isSelected = branch.id === activeBranchId;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setActiveBranchId(branch.id)}
                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-all ${
                      isSelected
                        ? 'bg-[#1E1B18] text-[#FAF8F5]'
                        : 'text-[#625A52] hover:text-[#1E1B18]'
                    }`}
                  >
                    {branch.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Branch Showcase */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#E3DBD0] bg-white shadow-[0_20px_50px_-28px_rgba(30,27,24,0.16)]">
            <div className="grid lg:grid-cols-12">
              <div className="relative lg:col-span-6">
                <img
                  src={currentBranch.image}
                  alt={currentBranch.name}
                  className="h-full min-h-[290px] w-full object-cover"
                />
                <span className="absolute top-5 left-5 rounded-full bg-[#FAF8F5]/95 px-4 py-1.5 text-[0.68rem] font-semibold tracking-[0.18em] text-[#1E1B18] uppercase">
                  {currentBranch.neighborhood}
                </span>
              </div>

              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:p-12">
                <div>
                  <h3 className="font-serif text-3xl font-medium text-[#1E1B18]">
                    {currentBranch.name}
                  </h3>

                  <div className="mt-6 space-y-4 text-sm text-[#5E564E]">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7F5B]" />
                      <div>
                        <p className="font-medium text-[#1E1B18]">{currentBranch.address}</p>
                        <p className="text-xs text-[#625A52]">{currentBranch.city}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7F5B]" />
                      <div>
                        <p>{currentBranch.hoursWeek}</p>
                        <p className="text-xs text-[#625A52]">{currentBranch.hoursSat}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-[#9E7F5B]" />
                      <p>
                        {currentBranch.phone} · WhatsApp {currentBranch.whatsappDisplay}
                      </p>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mt-7 border-t border-[#EFE9E0] pt-6">
                    <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#9E7F5B] uppercase">
                      Comodidades de la sede
                    </p>
                    <ul className="mt-3 space-y-2">
                      {currentBranch.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2.5 text-sm font-light text-[#5E564E]"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#9E7F5B]" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Branch Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(undefined, currentBranch.name)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1B18] px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#FAF8F5] uppercase transition-colors hover:bg-[#9E7F5B]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Solicitar Turno en esta Sede
                  </button>
                  <a
                    href={currentBranch.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD4C7] px-5 py-3 text-xs font-medium tracking-[0.1em] text-[#1E1B18] uppercase transition-colors hover:border-[#1E1B18]"
                  >
                    Cómo llegar
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
