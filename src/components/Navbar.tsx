import React, { useEffect } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { cliente } from '../config/applyClientConfig';
import { Link, useRouter } from '../lib/router';

interface NavbarProps {
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ mobileOpen, onMobileOpenChange }) => {
  const { pathname } = useRouter();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        onMobileOpenChange(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen, onMobileOpenChange]);

  const navLinks = [
    { label: 'Inicio', to: '/' },
    { label: 'Servicios', to: '/servicios' },
    { label: 'Zonas', to: '/zonas' },
    { label: 'Reseñas', to: '/resenas' },
    { label: cliente.agenda.etiquetaNav, to: '/turnos' },
  ];

  const isExternalCta = Boolean(cliente.contacto.turneroUrl);
  const ctaHref = cliente.contacto.turneroUrl || '/turnos';

  const isActiveLink = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <Link
          to="/"
          aria-label={`${cliente.marca.nombre} — Inicio`}
          onClick={() => onMobileOpenChange(false)}
          className="shrink-0"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const active = isActiveLink(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'font-semibold text-[var(--color-text)] underline decoration-[var(--color-accent)] decoration-2 underline-offset-8'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop primary CTA */}
        <div className="hidden lg:block">
          {isExternalCta ? (
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <Calendar className="h-3.5 w-3.5" />
              {cliente.agenda.ctaBoton}
            </a>
          ) : (
            <Link
              to="/turnos"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <Calendar className="h-3.5 w-3.5" />
              {cliente.agenda.ctaBoton}
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          {isExternalCta ? (
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => onMobileOpenChange(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3.5 py-2 text-[0.7rem] font-semibold tracking-[0.08em] text-white uppercase"
            >
              <Calendar className="h-3.5 w-3.5" />
              {cliente.agenda.ctaBoton}
            </a>
          ) : (
            <Link
              to="/turnos"
              onClick={() => onMobileOpenChange(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3.5 py-2 text-[0.7rem] font-semibold tracking-[0.08em] text-white uppercase"
            >
              <Calendar className="h-3.5 w-3.5" />
              {cliente.agenda.ctaBoton}
            </Link>
          )}
          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => onMobileOpenChange(!mobileOpen)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-5 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActiveLink(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => onMobileOpenChange(false)}
                  className={`rounded-xl px-3 py-3 text-base transition-colors ${
                    active
                      ? 'bg-[var(--color-surface)] font-semibold text-[var(--color-text)]'
                      : 'font-medium text-[var(--color-text)] hover:bg-[var(--color-surface)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 border-t border-[var(--color-border)] pt-4">
            {isExternalCta ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => onMobileOpenChange(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase"
              >
                <Calendar className="h-4 w-4" />
                {cliente.agenda.ctaBoton}
              </a>
            ) : (
              <Link
                to="/turnos"
                onClick={() => onMobileOpenChange(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase"
              >
                <Calendar className="h-4 w-4" />
                {cliente.agenda.ctaBoton}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
