import React from 'react';
import { motion } from 'framer-motion';

const METHODOLOGY = [
  {
    step: '01',
    title: 'Diagnóstico Médico Integral',
    description:
      'Evaluamos calidad dérmica, estructura anatómica, antecedentes clínicos y hábitos cotidianos antes de recomendar cualquier intervención.',
  },
  {
    step: '02',
    title: 'Plan Terapéutico a Medida',
    description:
      'Diseñamos protocolos progresivos que combinan medicina regenerativa, aparatología y dermocosmética con objetivos realistas y transparentes.',
  },
  {
    step: '03',
    title: 'Seguimiento Clínico Continuo',
    description:
      'Acompañamos la evolución de cada paciente con controles médicos programados, registro fotográfico confidencial y ajustes estacionales.',
  },
];

export const Philosophy: React.FC = () => {
  return (
    <section id="nosotros" className="bg-[#F2EDE6]/65 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Architectural Clinic Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[#E5DDD2] shadow-[0_20px_50px_-24px_rgba(30,27,24,0.2)]">
              <img
                src="/images/clinic-interior.jpg"
                alt="Recepción y sala de espera de la clínica ELÉA Medicina Estética"
                className="aspect-[4/4.7] w-full object-cover"
              />
              <div className="border-t border-[#E3DBD0] bg-[#FAF8F5] px-6 py-4">
                <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-[#9E7F5B] uppercase">
                  Espacios Diseñados para tu Privacidad
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#625A52]">
                  Consultorios habilitados, salas independientes y tiempos exclusivos para cada
                  paciente sin esperas innecesarias.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Philosophy & Methodology */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="editorial-kicker">Nuestra Filosofía</p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-normal text-[#1E1B18] sm:text-4xl lg:text-[2.85rem]">
              Medicina estética conservadora: preservar la{' '}
              <span className="italic text-[#826646]">identidad y salud</span> de tu piel.
            </h2>

            <p className="mt-5 text-[0.98rem] leading-relaxed font-light text-[#5E564E]">
              Creemos en una estética silenciosa y respetuosa. Nuestro compromiso no es transformar
              facciones, sino prevenir el envejecimiento prematuro, restaurar la calidad del tejido
              y acompañar cada etapa de la vida con rigor científico y calidez humana.
            </p>

            {/* 3-Step Clinical Methodology */}
            <div className="mt-10 divide-y divide-[#DDD4C7] border-y border-[#DDD4C7]">
              {METHODOLOGY.map((item) => (
                <div key={item.step} className="flex gap-6 py-6">
                  <span className="font-serif text-2xl font-medium text-[#9E7F5B]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#1E1B18]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed font-light text-[#5E564E]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
