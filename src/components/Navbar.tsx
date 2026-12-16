import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, MapPin, Clock, Instagram } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO } from '../data/clinicData';

interface NavbarProps {
  onOpenBooking: (preselectedTreatment?: string, preselectedBranch?: string) => void;
}

const NAV_LINKS = [
  { label: 'Filosofía', href: '#nosotros' },
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Tecnología', href: '#tecnologia' },
  { label: 'Equipo Médico', href: '#equipo' },
  { label: 'Sedes', href: '#sedes' },
  { label: 'Revista', href: '#revista' },
  { label: 'Contacto', href: '#contacto' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Subtle Top Utility Bar */}
      <div className="hidden bg-[#1E1B18] text-[#FAF8F5]/80 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[0.72rem] tracking-wide">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C6AD8F]" />
              Palermo Botánico · Zona Norte (Vicente López)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C6AD8F]" />
              {CLINIC_INFO.scheduleSummary}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappGlobal}`}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#C6AD8F]"
            >
              WhatsApp: {CLINIC_INFO.whatsappGlobalDisplay}
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6AD8F]"
            >
              <Instagram className="h-3.5 w-3.5" />
              {CLINIC_INFO.instagram}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Navegación principal"
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#E3DBD0] bg-[#FAF8F5]/95 shadow-[0_6px_30px_-12px_rgba(30,27,24,0.12)] backdrop-blur-md'
            : 'border-b border-[#E3DBD0]/60 bg-[#FAF8F5]/90 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:py-4">
          <a href="#inicio" aria-label="ELÉA Medicina Estética — Inicio">
            <BrandLogo variant="dark" />
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.8rem] font-medium tracking-[0.06em] text-[#4C453E] transition-colors hover:text-[#9E7F5B]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1B18] px-5 py-2.5 text-[0.76rem] font-medium tracking-[0.1em] text-[#FAF8F5] uppercase transition-all hover:bg-[#9E7F5B]"
            >
              <Calendar className="h-3.5 w-3.5" />
              Solicitar Consulta
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3DBD0] text-[#1E1B18] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E3DBD0] bg-[#FAF8F5] px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#E3DBD0]/60 pb-3 text-sm font-medium tracking-wide text-[#1E1B18]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-[#FAF8F5] uppercase"
              >
                <Calendar className="h-4 w-4" />
                Solicitar Consulta Diagnóstica
              </button>
              <div className="pt-2 text-xs text-[#625A52]">
                <p>Palermo Botánico · Zona Norte (Vicente López)</p>
                <p className="mt-1">{CLINIC_INFO.scheduleSummary}</p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
