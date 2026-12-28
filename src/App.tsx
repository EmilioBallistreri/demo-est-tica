import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { TurneroModal } from './components/TurneroModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouterProvider, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ZonesPage } from './pages/ZonesPage';
import { ZoneDetailPage } from './pages/ZoneDetailPage';
import { TurnosPage } from './pages/TurnosPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function AppShell() {
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingModal, setBookingModal] = useState<{
    open: boolean;
    service?: string;
    zone?: string;
  }>({ open: false });

  const openBooking = (service?: string, zone?: string) => {
    setBookingModal({ open: true, service, zone });
  };

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return <HomePage selectedService="" onOpenBooking={openBooking} />;
    }

    if (pathname === '/servicios') {
      return <ServicesPage onOpenBooking={(service) => openBooking(service)} />;
    }

    if (pathname.startsWith('/servicios/')) {
      const slug = safeDecode(pathname.slice('/servicios/'.length));
      return <ServiceDetailPage slug={slug} onOpenBooking={(service) => openBooking(service)} />;
    }

    if (pathname === '/zonas') {
      return <ZonesPage onOpenBooking={openBooking} />;
    }

    if (pathname.startsWith('/zonas/')) {
      const slug = safeDecode(pathname.slice('/zonas/'.length));
      return <ZoneDetailPage slug={slug} onOpenBooking={openBooking} />;
    }

    if (pathname === '/turnos' || pathname === '/agenda' || pathname === '/agenda-visita') {
      return <TurnosPage />;
    }

    if (pathname === '/resenas') {
      return <ReviewsPage />;
    }

    return <NotFoundPage pathname={pathname} />;
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <Navbar mobileOpen={mobileMenuOpen} onMobileOpenChange={setMobileMenuOpen} />

      <main>{renderPage()}</main>

      <FinalCtaFooter />

      <WhatsAppFloat hidden={mobileMenuOpen || bookingModal.open} />

      <TurneroModal
        open={bookingModal.open}
        initialService={bookingModal.service}
        initialZone={bookingModal.zone}
        onClose={() => setBookingModal((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </ErrorBoundary>
  );
}

export default App;
