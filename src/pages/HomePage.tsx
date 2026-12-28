import React, { useEffect } from 'react';
import { HeroSection } from '../components/HeroSection';
import { ReviewsSection } from '../components/ReviewsSection';
import { ServicesSection } from '../components/ServicesSection';
import { GalleryLocationSection } from '../components/GalleryLocationSection';
import { applyRouteSeo, cliente } from '../config/applyClientConfig';

interface HomePageProps {
  selectedService: string;
  onOpenBooking: (serviceName?: string, zoneName?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ selectedService, onOpenBooking }) => {
  useEffect(() => {
    applyRouteSeo({
      title: cliente.seo.title,
      description: cliente.seo.description,
      path: '/',
    });
  }, []);

  return (
    <>
      <HeroSection selectedService={selectedService} />
      <ReviewsSection />
      <ServicesSection onOpenBooking={(serviceName) => onOpenBooking(serviceName)} />
      <GalleryLocationSection />
    </>
  );
};
