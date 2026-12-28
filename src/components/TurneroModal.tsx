import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { TurneroWidget } from './TurneroWidget';
import { cliente } from '../config/applyClientConfig';

interface TurneroModalProps {
  open: boolean;
  initialService?: string;
  initialZone?: string;
  onClose: () => void;
}

export const TurneroModal: React.FC<TurneroModalProps> = ({
  open,
  initialService,
  initialZone,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isVisita = cliente.agenda.modo === 'visita';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isVisita ? 'Agenda de visita' : 'Turnero online'}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar turnero"
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <TurneroWidget
          variant="compact"
          initialService={initialService}
          initialZone={initialZone}
          inModal
        />
      </div>
    </div>
  );
};
