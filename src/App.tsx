import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { GalleryLocationSection } from './components/GalleryLocationSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export function App() {
  const [selectedService, setSelectedService] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <Navbar mobileOpen={mobileMenuOpen} onMobileOpenChange={setMobileMenuOpen} />

      <main>
        <HeroSection selectedService={selectedService} />
        <ReviewsSection />
        <ServicesSection onSelectService={setSelectedService} />
        <GalleryLocationSection />
        <FinalCtaFooter />
      </main>

      <WhatsAppFloat hidden={mobileMenuOpen} />
    </div>
  );
}

export default App;
