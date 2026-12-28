import React from 'react';
import { RefreshCw } from 'lucide-react';
import { cliente } from '../config/applyClientConfig';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, info.componentStack);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-bg)] px-6 text-center text-[var(--color-text)]">
          <p className="kicker">{cliente.marca.nombre}</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold">
            Ocurrió un inconveniente inesperado
          </h1>
          <p className="mt-3 max-w-md text-sm text-[var(--color-text-muted)]">
            Podés recargar la página para continuar navegando con normalidad.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase hover:bg-[var(--color-accent-hover)]"
          >
            <RefreshCw className="h-4 w-4" />
            Recargar sitio
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
