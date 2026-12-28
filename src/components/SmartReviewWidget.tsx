import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Lock,
  RotateCcw,
  Send,
  Star,
} from 'lucide-react';
import { cliente } from '../config/applyClientConfig';

interface SmartReviewWidgetProps {
  compact?: boolean;
}

const STAR_LABELS: Record<number, string> = {
  1: 'Muy mala experiencia',
  2: 'Podría mejorar mucho',
  3: 'Regular, hay cosas por mejorar',
  4: '¡Muy buena experiencia!',
  5: '¡Excelente atención!',
};

const FEEDBACK_STORAGE_KEY = 'elea_internal_reviews_v1';

export const SmartReviewWidget: React.FC<SmartReviewWidgetProps> = ({ compact = false }) => {
  const filtro = cliente.resenas.filtro;
  const threshold = filtro.umbralGoogle || 4;

  const [hovered, setHovered] = useState<number>(0);
  const [rating, setRating] = useState<number>(0);
  const [authorName, setAuthorName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [serviceUsed, setServiceUsed] = useState(
    cliente.servicios.items[0]?.nombre || 'Consulta general'
  );
  const [comment, setComment] = useState('');
  const [internalTicket, setInternalTicket] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const activeStars = hovered || rating;
  const isPositive = rating >= threshold;
  const isNegative = rating > 0 && rating < threshold;

  const handleReset = () => {
    setRating(0);
    setHovered(0);
    setAuthorName('');
    setContactPhone('');
    setComment('');
    setInternalTicket(null);
  };

  const handleSubmitInternal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmitting(true);
    const ticketId = `INT-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      ticketId,
      rating,
      authorName: authorName.trim() || 'Anónimo',
      contactPhone: contactPhone.trim(),
      serviceUsed,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const parsed = JSON.parse(localStorage.getItem(FEEDBACK_STORAGE_KEY) || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify([payload, ...existing]));
    } catch {
      // Ignore storage errors
    }

    if (filtro.webhookUrl) {
      try {
        await fetch(filtro.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {
        // Keep UX seamless even if optional webhook fails
      }
    }

    setSubmitting(false);
    setInternalTicket(ticketId);
  };

  return (
    <div
      className={`rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm ${
        compact ? 'p-5 sm:p-7' : 'p-6 sm:p-9'
      }`}
    >
      {/* Header & Star Picker */}
      <div className="flex flex-col items-center text-center">
        <span className="kicker">Calificá tu experiencia</span>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
          {filtro.tituloWidget}
        </h3>
        <p className="mt-1.5 max-w-xl text-sm text-[var(--color-text-muted)]">
          {filtro.subtituloWidget}
        </p>

        {/* Interactive 1-5 Star Selector */}
        <div
          className="mt-5 flex items-center justify-center gap-2 sm:gap-3"
          role="radiogroup"
          aria-label="Seleccioná tu calificación de 1 a 5 estrellas"
          onMouseLeave={() => setHovered(0)}
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const filled = star <= activeStars;
            return (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={rating === star}
                aria-label={`${star} ${star === 1 ? 'estrella' : 'estrellas'} — ${STAR_LABELS[star]}`}
                onMouseEnter={() => setHovered(star)}
                onFocus={() => setHovered(star)}
                onBlur={() => setHovered(0)}
                onClick={() => {
                  setRating(star);
                  setInternalTicket(null);
                }}
                className="group cursor-pointer rounded-full p-1 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <Star
                  className={`h-9 w-9 transition-colors sm:h-11 sm:w-11 ${
                    filled
                      ? 'fill-[#D49B1A] text-[#D49B1A]'
                      : 'fill-transparent text-[var(--color-border)] group-hover:text-[#D49B1A]/60'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <p className="mt-2.5 min-h-[1.25rem] text-xs font-semibold text-[var(--color-accent-hover)]">
          {activeStars > 0 ? `${activeStars}/5 · ${STAR_LABELS[activeStars]}` : 'Tocá una estrella para calificar'}
        </p>
      </div>

      {/* BRANCH A: 4 or 5 Stars -> Direct to Google Reviews */}
      {isPositive && (
        <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#1F5E3B]/25 bg-[#1F5E3B]/6 p-5 text-center sm:p-6">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg font-bold text-[var(--color-primary)] shadow-sm">
            G
          </div>
          <h4 className="mt-3 font-serif text-2xl font-semibold text-[var(--color-text)]">
            ¡Gracias por tus {rating} estrellas!
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
            {filtro.mensajePositivo}
          </p>

          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={cliente.contacto.googleWriteReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] sm:w-auto"
            >
              {filtro.ctaGoogle}
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Cambiar calificación
            </button>
          </div>
        </div>
      )}

      {/* BRANCH B: 1, 2, or 3 Stars -> Private Internal Feedback (NEVER redirects to Google) */}
      {isNegative && !internalTicket && (
        <form
          onSubmit={handleSubmitInternal}
          className="mx-auto mt-6 max-w-xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 sm:p-6"
        >
          <div className="flex items-start gap-2.5">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-hover)]" />
            <div>
              <h4 className="text-sm font-semibold text-[var(--color-text)]">
                Envianos un mensaje interno directo
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                {filtro.mensajeNegativo}
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="review-internal-name"
                className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
              >
                Tu nombre *
              </label>
              <input
                id="review-internal-name"
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ej. Laura Fernández"
                className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="review-internal-phone"
                className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
              >
                WhatsApp / Teléfono (para responderte)
              </label>
              <input
                id="review-internal-phone"
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="Ej. 11 5555-1234"
                className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]"
              />
            </div>
          </div>

          <div className="mt-3.5">
            <label
              htmlFor="review-internal-service"
              className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
            >
              Servicio o atención recibida
            </label>
            <select
              id="review-internal-service"
              value={serviceUsed}
              onChange={(e) => setServiceUsed(e.target.value)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]"
            >
              <option value="Atención / Recepción">Atención / Recepción</option>
              {cliente.servicios.items.map((item) => (
                <option key={item.id} value={item.nombre}>
                  {item.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-3.5">
            <label
              htmlFor="review-internal-comment"
              className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
            >
              ¿Qué pasó o qué podemos mejorar? *
            </label>
            <textarea
              id="review-internal-comment"
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Contanos en detalle tu experiencia para poder resolverlo..."
              className="w-full resize-none rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]"
            />
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Cambiar estrellas
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-50 sm:w-auto"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? 'Enviando...' : filtro.ctaInterno}
            </button>
          </div>
        </form>
      )}

      {/* BRANCH B CONFIRMED: Internal Ticket Sent */}
      {isNegative && internalTicket && (
        <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 text-center sm:p-6">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-accent-hover)]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
            Mensaje privado recibido · #{internalTicket}
          </p>
          <h4 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-text)]">
            Gracias por contarnos{authorName.trim() ? `, ${authorName.trim().split(' ')[0]}` : ''}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
            {filtro.mensajeConfirmacionInterna}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--color-text-muted)] underline hover:text-[var(--color-text)]"
          >
            Volver al inicio del calificador
          </button>
        </div>
      )}
    </div>
  );
};
