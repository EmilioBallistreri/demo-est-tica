import React, { useState } from 'react';
import { Mail, Phone, Instagram, Clock, CheckCircle2, Send } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRANCHES, CATEGORY_META, CLINIC_INFO } from '../data/clinicData';

export const ContactAndFooter: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    branch: BRANCHES[0].name,
    interest: 'Medicina Facial',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contacto" className="border-t border-[#E3DBD0] bg-[#F2EDE6]/60 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Direct Channels */}
            <div className="lg:col-span-5">
              <p className="editorial-kicker">Contacto &amp; Turnos</p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-normal text-[#1E1B18] sm:text-4xl">
                Comenzá con una <span className="italic text-[#826646]">evaluación a medida</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed font-light text-[#5E564E]">
                Completá el formulario o escribinos directamente por WhatsApp. Nuestra recepción
                médica responderá tu consulta en el día para coordinar el horario más conveniente.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#DDD4C7] pt-7 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 text-[#9E7F5B]" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#625A52] uppercase">
                      WhatsApp Central de Turnos
                    </p>
                    <a
                      href={`https://wa.me/${CLINIC_INFO.whatsappGlobal}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 block font-medium text-[#1E1B18] hover:text-[#9E7F5B]"
                    >
                      {CLINIC_INFO.whatsappGlobalDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 text-[#9E7F5B]" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#625A52] uppercase">
                      Correo Institucional
                    </p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="mt-0.5 block font-medium text-[#1E1B18] hover:text-[#9E7F5B]"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 text-[#9E7F5B]" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#625A52] uppercase">
                      Horarios de Atención
                    </p>
                    <p className="mt-0.5 text-[#5E564E]">{CLINIC_INFO.scheduleSummary}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="mt-0.5 h-4 w-4 text-[#9E7F5B]" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#625A52] uppercase">
                      Instagram Oficial
                    </p>
                    <p className="mt-0.5 font-medium text-[#1E1B18]">{CLINIC_INFO.instagram}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E3DBD0] bg-white p-8 shadow-[0_20px_50px_-30px_rgba(30,27,24,0.16)] sm:p-10">
                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3D4A40]/10 text-[#3D4A40]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 font-serif text-3xl font-medium text-[#1E1B18]">
                      Recibimos tu consulta
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed font-light text-[#5E564E]">
                      Gracias, <strong className="font-medium text-[#1E1B18]">{formData.name}</strong>.
                      Nuestro equipo de <strong className="font-medium text-[#1E1B18]">{formData.branch}</strong> se
                      pondrá en contacto a la brevedad para coordinar tu evaluación en{' '}
                      <strong className="font-medium text-[#1E1B18]">{formData.interest}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          branch: BRANCHES[0].name,
                          interest: 'Medicina Facial',
                          message: '',
                        });
                      }}
                      className="mt-7 cursor-pointer rounded-full border border-[#1E1B18] px-6 py-2.5 text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#1E1B18] hover:text-white"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#1E1B18]">
                        Solicitar asesoramiento personalizado
                      </h3>
                      <p className="mt-1 text-xs text-[#625A52]">
                        Tus datos son tratados con estricta confidencialidad médica.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#4C453E]">
                          Nombre y Apellido *
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Ej. Lucía Fernández"
                          className="w-full rounded-xl border border-[#DDD4C7] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1E1B18] outline-none transition-colors focus:border-[#9E7F5B] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#4C453E]">
                          Teléfono / WhatsApp *
                        </label>
                        <input
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+54 9 11 ..."
                          className="w-full rounded-xl border border-[#DDD4C7] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1E1B18] outline-none transition-colors focus:border-[#9E7F5B] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#4C453E]">
                          Correo Electrónico *
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="nombre@correo.com"
                          className="w-full rounded-xl border border-[#DDD4C7] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1E1B18] outline-none transition-colors focus:border-[#9E7F5B] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#4C453E]">
                          Sede de preferencia
                        </label>
                        <select
                          value={formData.branch}
                          onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                          className="w-full rounded-xl border border-[#DDD4C7] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1E1B18] outline-none transition-colors focus:border-[#9E7F5B] focus:bg-white"
                        >
                          {BRANCHES.map((b) => (
                            <option key={b.id} value={b.name}>
                              {b.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#4C453E]">
                        Área de interés
                      </label>
                      <select
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full rounded-xl border border-[#DDD4C7] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1E1B18] outline-none transition-colors focus:border-[#9E7F5B] focus:bg-white"
                      >
                        <option value="Evaluación Médica General">Evaluación Médica General</option>
                        {CATEGORY_META.filter((c) => c.id !== 'todos').map((c) => (
                          <option key={c.id} value={c.label}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#4C453E]">
                        Contanos brevemente tu objetivo o disponibilidad horaria
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Ej. Me interesa realizar una consulta por bioestimuladores de colágeno en horario de tarde..."
                        className="w-full resize-none rounded-xl border border-[#DDD4C7] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1E1B18] outline-none transition-colors focus:border-[#9E7F5B] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#FAF8F5] uppercase transition-colors hover:bg-[#9E7F5B]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Enviar Consulta
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-[#1E1B18] pt-16 pb-10 text-[#FAF8F5]/80">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <BrandLogo variant="light" />
              <p className="mt-5 max-w-xs text-sm leading-relaxed font-light text-[#FAF8F5]/65">
                Clínica de medicina estética conservadora, salud capilar y dermatología regenerativa.
                Ciencia, ética médica y calidez en cada etapa de tu bienestar.
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h4 className="font-sans text-[0.7rem] font-semibold tracking-[0.2em] text-[#C6AD8F] uppercase">
                Clínica
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-light">
                <li>
                  <a href="#nosotros" className="transition-colors hover:text-white">
                    Nuestra Filosofía
                  </a>
                </li>
                <li>
                  <a href="#tecnologia" className="transition-colors hover:text-white">
                    Tecnología Médica
                  </a>
                </li>
                <li>
                  <a href="#equipo" className="transition-colors hover:text-white">
                    Equipo Médico
                  </a>
                </li>
                <li>
                  <a href="#revista" className="transition-colors hover:text-white">
                    Revista &amp; Guías
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    Preguntas Frecuentes
                  </a>
                </li>
              </ul>
            </div>

            {/* Specialties */}
            <div className="lg:col-span-3">
              <h4 className="font-sans text-[0.7rem] font-semibold tracking-[0.2em] text-[#C6AD8F] uppercase">
                Especialidades
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-light">
                {CATEGORY_META.filter((c) => c.id !== 'todos').map((cat) => (
                  <li key={cat.id}>
                    <a href="#tratamientos" className="transition-colors hover:text-white">
                      {cat.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Branches */}
            <div className="lg:col-span-3">
              <h4 className="font-sans text-[0.7rem] font-semibold tracking-[0.2em] text-[#C6AD8F] uppercase">
                Sedes
              </h4>
              <div className="mt-4 space-y-4 text-sm font-light">
                {BRANCHES.map((branch) => (
                  <div key={branch.id}>
                    <p className="font-medium text-[#FAF8F5]">{branch.name}</p>
                    <p className="text-xs text-[#FAF8F5]/60">{branch.address}</p>
                    <p className="text-xs text-[#FAF8F5]/60">{branch.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#FAF8F5]/50 md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.brandName} — {CLINIC_INFO.subtitle}. Todos
              los derechos reservados.
            </p>
            <p className="max-w-lg text-left md:text-right">
              Todos los procedimientos requieren evaluación médica previa. Los resultados pueden
              variar según las características biológicas de cada paciente.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
