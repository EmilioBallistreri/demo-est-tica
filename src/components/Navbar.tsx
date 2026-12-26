import React, { useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { cliente } from '../config/applyClientConfig';

interface NavbarProps {
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
];

export const Navbar: React.FC<NavbarProps> = ({ mobileOpen, onMobileOpenChange }) => {
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        onMobileOpenChange(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen, onMobileOpenChange]);

  const ctaHref = cliente.contacto.turneroUrl || '#turno-rapido';
  const isExternalCta = Boolean(cliente.contacto.turneroUrl);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <a
          href="#inicio"
          aria-label={`${cliente.marca.nombre} — Inicio`}
          onClick={() => onMobileOpenChange(false)}
          className="shrink-0"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Desktop links (5 short anchors) */}
        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop primary CTA */}
        <div className="hidden lg:block">
          <a
            href={ctaHref}
            target={isExternalCta ? '_blank' : undefined}
            rel={isExternalCta ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            <Calendar className="h-3.5 w-3.5" />
            Pedí tu turno
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={ctaHref}
            target={isExternalCta ? '_blank' : undefined}
            rel={isExternalCta ? 'noreferrer' : undefined}
            onClick={() => onMobileOpenChange(false)}
            className="inline-flex items-center rounded-full bg-[var(--color-primary)] px-3.5 py-2 text-[0.7rem] font-semibold tracking-[0.08em] text-white uppercase"
          >
            Pedí tu turno
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => onMobileOpenChange(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)]"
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => onMobileOpenChange(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 border-t border-[var(--color-border)] pt-4">
            <a
              href={ctaHref}
              target={isExternalCta ? '_blank' : undefined}
              rel={isExternalCta ? 'noreferrer' : undefined}
              onClick={() => onMobileOpenChange(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase"
            >
              <Calendar className="h-4 w-4" />
              Pedí tu turno
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
