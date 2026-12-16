import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroProps {
  onOpenBooking: (preselectedTreatment?: string, preselectedBranch?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#FAF8F5] pt-28 pb-16 md:pt-36 lg:pt-40 lg:pb-24"
    >
      {/* Subtle Architectural Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[560px] w-1/2 bg-gradient-to-b from-[#F2EDE6] to-transparent opacity-80"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E3DBD0] bg-white/80 px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9E7F5B]" />
              <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-[#625A52] uppercase">
                Clínica de Medicina Estética
              </span>
            </div>

            <h1 className="mt-7 font-serif text-[2.75rem] leading-[1.06] font-normal text-[#1E1B18] sm:text-[3.5rem] lg:text-[4rem]">
              Realzamos tu belleza natural con{' '}
              <span className="italic text-[#826646]">ciencia, criterio médico</span> y armonía.
            </h1>

            <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed font-light text-[#5E564E] sm:text-[1.05rem]">
              En <strong className="font-medium text-[#1E1B18]">ELÉA</strong> concebimos la estética
              desde la salud integral de la piel. Cada protocolo comienza con un diagnóstico médico
              individualizado, tecnología certificada y un seguimiento cercano para resultados
              sobrios, seguros y duraderos.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#1E1B18] px-7 py-4 text-[0.78rem] font-medium tracking-[0.14em] text-[#FAF8F5] uppercase transition-all hover:bg-[#9E7F5B]"
              >
                <Calendar className="h-4 w-4" />
                Reservar Consulta
              </button>
              <a
                href="#tratamientos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CFC4B5] bg-transparent px-7 py-4 text-[0.78rem] font-medium tracking-[0.14em] text-[#1E1B18] uppercase transition-all hover:border-[#1E1B18] hover:bg-[#F2EDE6]"
              >
                Explorar Tratamientos
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Medical Reassurance Note */}
            <div className="mt-9 flex items-center gap-3 border-t border-[#E3DBD0] pt-6 text-xs text-[#625A52]">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#9E7F5B]" />
              <p>
                Dirección y atención exclusiva por médicos matriculados. Productos trazables
                aprobados por <strong className="font-medium text-[#1E1B18]">ANMAT y FDA</strong>.
              </p>
            </div>
          </motion.div>

          {/* Editorial Photography Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut', delay: 0.1 }}
            className="relative lg:col-span-6 xl:col-span-6"
          >
            <div className="relative mx-auto max-w-xl lg:ml-auto">
              {/* Architectural offset frame */}
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 hidden h-full w-full rounded-[1.75rem] border border-[#C6AD8F]/50 sm:block"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] bg-[#EAE3D9] shadow-[0_24px_60px_-24px_rgba(30,27,24,0.22)]">
                <img
                  src="/images/hero-beauty.jpg"
                  alt="Paciente con piel luminosa y natural en clínica ELÉA Medicina Estética"
                  className="aspect-[4/4.6] w-full object-cover object-center sm:aspect-[4/4.2]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B18]/35 via-transparent to-transparent" />

                {/* Floating Editorial Badge */}
                <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/25 bg-[#FAF8F5]/92 p-4 backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-[#9E7F5B] uppercase">
                        Primera Evaluación Médica
                      </p>
                      <p className="mt-1 font-serif text-lg font-medium text-[#1E1B18]">
                        Planificación facial, corporal y capilar a medida
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenBooking('Evaluación Médica Diagnóstica')}
                      aria-label="Agendar evaluación médica diagnóstica"
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#1E1B18] text-[#FAF8F5] transition-colors hover:bg-[#9E7F5B]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clinical Trust Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-y border-[#E3DBD0] py-8 md:grid-cols-4 lg:mt-20">
          {CLINIC_INFO.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-start md:items-center md:text-center ${
                idx !== 0 ? 'md:border-l md:border-[#E3DBD0] md:pl-6' : ''
              }`}
            >
              <span className="font-serif text-3xl font-medium text-[#1E1B18] sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1.5 text-[0.72rem] font-medium tracking-[0.14em] text-[#625A52] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
