import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Microscope, Award, Lock } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Equipamiento Certificado',
    description:
      'Plataformas láser, radiofrecuencia fraccionada y aparatología corporal originales con calibración periódica y aprobación ANMAT / FDA.',
  },
  {
    icon: Award,
    title: 'Laboratorios de Primera Línea',
    description:
      'Trabajamos exclusivamente con bioestimuladores, ácidos hialurónicos y toxinas trazables de laboratorios internacionales líderes.',
  },
  {
    icon: Microscope,
    title: 'Diagnóstico Digital 3D',
    description:
      'Análisis multiespectral de piel y tricoscopía de alta definición para medir resultados objetivos en cada control clínico.',
  },
  {
    icon: Lock,
    title: 'Bioseguridad y Privacidad',
    description:
      'Protocolos hospitalarios de esterilización, historia clínica digital confidencial y salas pensadas para tu máxima reserva.',
  },
];

const STANDARDS = [
  'Trazabilidad de lotes en cada procedimiento',
  'Historia clínica y seguimiento fotográfico',
  'Atención exclusiva con turno programado',
  'Habilitación ministerial en todas las sedes',
];

export const TechnologySection: React.FC = () => {
  return (
    <section id="tecnologia" className="bg-[#1E1B18] py-20 text-[#FAF8F5] lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#C6AD8F] uppercase">
              Respaldo Científico &amp; Tecnología
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-normal text-[#FAF8F5] sm:text-4xl lg:text-[2.9rem]">
              Innovación médica al servicio de{' '}
              <span className="italic text-[#C6AD8F]">resultados seguros</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[0.95rem] leading-relaxed font-light text-[#FAF8F5]/72">
              La excelencia en medicina estética se construye con formación continua, insumos
              auténticos y equipamiento de grado médico. Nunca improvisamos ni comprometemos la
              seguridad del paciente.
            </p>
          </div>
        </div>

        {/* 4 Pillars */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/10 bg-[#27231F] p-7 transition-colors hover:border-[#C6AD8F]/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C6AD8F]/35 bg-[#1E1B18] text-[#C6AD8F]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3 className="mt-6 font-serif text-xl font-medium text-[#FAF8F5]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed font-light text-[#FAF8F5]/68">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Standards Bar */}
        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map((item) => (
            <div key={item} className="flex items-center gap-3 text-xs text-[#FAF8F5]/75">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6AD8F]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
