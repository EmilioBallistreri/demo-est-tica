import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { MEDICAL_TEAM } from '../data/clinicData';

export const MedicalTeamSection: React.FC = () => {
  return (
    <section id="equipo" className="bg-[#FAF8F5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="editorial-kicker">Dirección &amp; Staff Clínico</p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-normal text-[#1E1B18] sm:text-4xl lg:text-[2.95rem]">
            Un equipo médico dedicado a tu{' '}
            <span className="italic text-[#826646]">cuidado integral</span>
          </h2>
          <p className="mt-4 text-[0.96rem] leading-relaxed font-light text-[#5E564E]">
            Médicos matriculados en formación continua internacional, comprometidos con la ética
            clínica, la escucha atenta y el acompañamiento transparente.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {MEDICAL_TEAM.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3DBD0] bg-white"
            >
              <div className="relative overflow-hidden bg-[#ECE5DB]">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="aspect-[4/4.6] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute right-4 bottom-4 rounded-full bg-[#1E1B18]/85 px-3.5 py-1 text-[0.65rem] font-medium tracking-[0.12em] text-[#FAF8F5] backdrop-blur-sm">
                  {doc.license}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl font-medium text-[#1E1B18]">{doc.name}</h3>
                <p className="mt-1 text-xs font-semibold tracking-[0.06em] text-[#9E7F5B]">
                  {doc.role}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed font-light text-[#5E564E]">
                  {doc.bio}
                </p>

                <div className="mt-5 space-y-2 border-t border-[#EFE9E0] pt-4">
                  {doc.credentials.map((cred) => (
                    <div key={cred} className="flex items-start gap-2 text-xs text-[#625A52]">
                      <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E7F5B]" />
                      <span>{cred}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
