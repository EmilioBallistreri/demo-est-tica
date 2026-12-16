import React, { useState, useEffect } from 'react';
import { X, Clock, Calendar, Check, Sparkles, CheckCircle2, MessageCircle } from 'lucide-react';
import { Article, BRANCHES, CLINIC_INFO, TREATMENTS, Treatment } from '../data/clinicData';

/* ---------------- Treatment Detail Modal ---------------- */
interface TreatmentModalProps {
  treatment: Treatment | null;
  onClose: () => void;
  onBookTreatment: (treatmentName: string) => void;
}

export const TreatmentModal: React.FC<TreatmentModalProps> = ({
  treatment,
  onClose,
  onBookTreatment,
}) => {
  useEffect(() => {
    if (!treatment) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [treatment, onClose]);

  if (!treatment) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={treatment.name}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E3DBD0] bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del tratamiento"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1E1B18] shadow-sm transition-colors hover:bg-[#1E1B18] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative h-56 overflow-hidden bg-[#E8E1D7] sm:h-64">
          <img
            src={treatment.image}
            alt={treatment.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/65 via-transparent to-transparent" />
          <div className="absolute right-6 bottom-5 left-6">
            <span className="rounded-full bg-[#FAF8F5]/92 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.16em] text-[#1E1B18] uppercase">
              {treatment.categoryLabel}
            </span>
            <h3 className="mt-2 font-serif text-3xl font-medium text-white">{treatment.name}</h3>
          </div>
        </div>

        <div className="p-7 sm:p-9">
          <p className="text-sm leading-relaxed font-light text-[#4C453E]">
            {treatment.fullDescription}
          </p>

          {/* Key Clinical Specs */}
          <div className="mt-6 grid gap-3 rounded-2xl border border-[#E3DBD0] bg-white p-5 sm:grid-cols-3">
            <div>
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-[#9E7F5B] uppercase">
                Duración
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#1E1B18]">
                <Clock className="h-3.5 w-3.5 text-[#9E7F5B]" />
                {treatment.duration}
              </p>
            </div>
            <div>
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-[#9E7F5B] uppercase">
                Frecuencia sugerida
              </p>
              <p className="mt-1 text-sm font-medium text-[#1E1B18]">{treatment.sessions}</p>
            </div>
            <div>
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-[#9E7F5B] uppercase">
                Recuperación
              </p>
              <p className="mt-1 text-sm font-medium text-[#1E1B18]">{treatment.recovery}</p>
            </div>
          </div>

          {/* Benefits */}
          <div className="mt-6">
            <h4 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#1E1B18] uppercase">
              Beneficios principales
            </h4>
            <ul className="mt-3 space-y-2.5">
              {treatment.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm font-light text-[#4C453E]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7F5B]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ideal For */}
          <div className="mt-6 rounded-xl bg-[#F2EDE6] p-4">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#826646] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              ¿Para quién está indicado?
            </p>
            <p className="mt-1.5 text-sm font-light text-[#4C453E]">{treatment.idealFor}</p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onBookTreatment(treatment.name)}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-[#FAF8F5] uppercase transition-colors hover:bg-[#9E7F5B]"
            >
              <Calendar className="h-4 w-4" />
              Consultar por este protocolo
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-[#DDD4C7] px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-[#5E564E] uppercase hover:border-[#1E1B18] hover:text-[#1E1B18]"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Article Reader Modal ---------------- */
interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onBookConsultation: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  onBookConsultation,
}) => {
  useEffect(() => {
    if (!article) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E3DBD0] bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar artículo"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1E1B18] shadow-sm hover:bg-[#1E1B18] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <img src={article.image} alt={article.title} className="h-56 w-full object-cover" />

        <div className="p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-[0.7rem] font-semibold tracking-[0.16em] text-[#9E7F5B] uppercase">
            <span>{article.category}</span>
            <span className="text-[#C6AD8F]">•</span>
            <span className="text-[#625A52]">{article.date}</span>
            <span className="text-[#C6AD8F]">•</span>
            <span className="text-[#625A52]">{article.readTime}</span>
          </div>

          <h3 className="mt-3 font-serif text-3xl leading-snug font-medium text-[#1E1B18]">
            {article.title}
          </h3>
          <p className="mt-2 text-xs text-[#625A52]">Por {article.author} — Equipo Médico ELÉA</p>

          <div className="mt-6 space-y-4 border-t border-[#E3DBD0] pt-6 text-[0.95rem] leading-relaxed font-light text-[#4C453E]">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#F2EDE6] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-serif text-xl font-medium text-[#1E1B18]">
                ¿Te gustaría evaluar este tema en consulta?
              </p>
              <p className="mt-0.5 text-xs text-[#625A52]">
                Nuestro equipo médico realiza evaluaciones personalizadas.
              </p>
            </div>
            <button
              type="button"
              onClick={onBookConsultation}
              className="shrink-0 cursor-pointer rounded-full bg-[#1E1B18] px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[#FAF8F5] uppercase hover:bg-[#9E7F5B]"
            >
              Solicitar Turno
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Appointment Booking Modal ---------------- */
interface BookingModalProps {
  isOpen: boolean;
  initialTreatment?: string;
  initialBranch?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialTreatment,
  initialBranch,
  onClose,
}) => {
  const [branch, setBranch] = useState(initialBranch || BRANCHES[0].name);
  const [treatment, setTreatment] = useState(initialTreatment || 'Evaluación Médica Diagnóstica');
  const [timeSlot, setTimeSlot] = useState('Mañana (9:00 a 13:00 hs)');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setBranch(initialBranch || BRANCHES[0].name);
      setTreatment(initialTreatment || 'Evaluación Médica Diagnóstica');
      setConfirmed(false);
    }
  }, [isOpen, initialTreatment, initialBranch]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  const whatsappText = encodeURIComponent(
    `Hola ELÉA, solicité turno desde la web para "${treatment}" en ${branch} (franja: ${timeSlot}). Mi nombre es ${name}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Solicitar Consulta Médica"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E3DBD0] bg-[#FAF8F5] p-7 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana de turnos"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DDD4C7] text-[#1E1B18] transition-colors hover:bg-[#1E1B18] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmed ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3D4A40]/12 text-[#3D4A40]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="mt-5 text-[0.68rem] font-semibold tracking-[0.2em] text-[#9E7F5B] uppercase">
              Solicitud Registrada
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#1E1B18]">
              Te esperamos en ELÉA
            </h3>
            <p className="mt-3 text-sm leading-relaxed font-light text-[#5E564E]">
              Registramos tu pedido para <strong className="font-medium text-[#1E1B18]">{treatment}</strong> en{' '}
              <strong className="font-medium text-[#1E1B18]">{branch}</strong> ({timeSlot}). Nuestra
              recepción confirmará día y horario disponible a la brevedad.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappGlobal}?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3D4A40] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#2F3A32]"
              >
                <MessageCircle className="h-4 w-4" />
                Agilizar confirmación por WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-[#DDD4C7] px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#5E564E] uppercase hover:border-[#1E1B18] hover:text-[#1E1B18]"
              >
                Volver al sitio
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="editorial-kicker">Agenda Online</p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#1E1B18]">
              Solicitar Consulta Médica
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#625A52]">
              Seleccioná sede, motivo de consulta y franja horaria de preferencia.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4C453E]">Sede *</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBranch(b.name)}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${
                        branch === b.name
                          ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FAF8F5]'
                          : 'border-[#DDD4C7] bg-white text-[#4C453E] hover:border-[#9E7F5B]'
                      }`}
                    >
                      <span className="block font-medium">{b.name}</span>
                      <span
                        className={`mt-0.5 block text-[0.68rem] ${
                          branch === b.name ? 'text-[#FAF8F5]/70' : 'text-[#8C8379]'
                        }`}
                      >
                        {b.neighborhood}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4C453E]">
                  Tratamiento o motivo de consulta
                </label>
                <select
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD4C7] bg-white px-4 py-3 text-sm text-[#1E1B18] outline-none focus:border-[#9E7F5B]"
                >
                  <option value="Evaluación Médica Diagnóstica">Evaluación Médica Diagnóstica</option>
                  {TREATMENTS.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4C453E]">
                  Franja horaria preferida
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD4C7] bg-white px-4 py-3 text-sm text-[#1E1B18] outline-none focus:border-[#9E7F5B]"
                >
                  <option value="Mañana (9:00 a 13:00 hs)">Mañana (9:00 a 13:00 hs)</option>
                  <option value="Mediodía / Siesta (13:00 a 16:00 hs)">
                    Mediodía / Tarde temprana (13:00 a 16:00 hs)
                  </option>
                  <option value="Tarde (16:00 a 20:00 hs)">Tarde (16:00 a 20:00 hs)</option>
                  <option value="Sábados por la mañana">Sábados por la mañana</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4C453E]">
                  Nombre y Apellido *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre completo"
                  className="w-full rounded-xl border border-[#DDD4C7] bg-white px-4 py-3 text-sm text-[#1E1B18] outline-none focus:border-[#9E7F5B]"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#4C453E]">
                    WhatsApp / Teléfono *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+54 9 11 ..."
                    className="w-full rounded-xl border border-[#DDD4C7] bg-white px-4 py-3 text-sm text-[#1E1B18] outline-none focus:border-[#9E7F5B]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#4C453E]">
                    Correo Electrónico *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="w-full rounded-xl border border-[#DDD4C7] bg-white px-4 py-3 text-sm text-[#1E1B18] outline-none focus:border-[#9E7F5B]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-6 py-4 text-xs font-medium tracking-[0.16em] text-[#FAF8F5] uppercase transition-colors hover:bg-[#9E7F5B]"
              >
                <Calendar className="h-4 w-4" />
                Confirmar Solicitud de Turno
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
