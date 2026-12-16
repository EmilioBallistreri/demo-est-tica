import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { TreatmentsSection } from './components/TreatmentsSection';
import { TechnologySection } from './components/TechnologySection';
import { MedicalTeamSection } from './components/MedicalTeamSection';
import { TestimonialsAndBranches } from './components/TestimonialsAndBranches';
import { JournalAndFaq } from './components/JournalAndFaq';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ArticleModal, BookingModal, TreatmentModal } from './components/Modals';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Article, Treatment } from './data/clinicData';

export function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    treatment?: string;
    branch?: string;
  }>({ open: false });

  const openBooking = (preselectedTreatment?: string, preselectedBranch?: string) => {
    setSelectedTreatment(null);
    setSelectedArticle(null);
    setBookingState({
      open: true,
      treatment: preselectedTreatment,
      branch: preselectedBranch,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1B18]">
      <Navbar onOpenBooking={openBooking} />

      <main>
        <Hero onOpenBooking={openBooking} />
        <Philosophy />
        <TreatmentsSection
          onSelectTreatment={setSelectedTreatment}
          onOpenBooking={openBooking}
        />
        <TechnologySection />
        <MedicalTeamSection />
        <TestimonialsAndBranches onOpenBooking={openBooking} />
        <JournalAndFaq onSelectArticle={setSelectedArticle} />
        <ContactAndFooter />
      </main>

      <WhatsAppFloat />

      <TreatmentModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
        onBookTreatment={(treatmentName) => openBooking(treatmentName)}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onBookConsultation={() => openBooking('Evaluación Médica Diagnóstica')}
      />

      <BookingModal
        isOpen={bookingState.open}
        initialTreatment={bookingState.treatment}
        initialBranch={bookingState.branch}
        onClose={() => setBookingState({ open: false })}
      />
    </div>
  );
}

export default App;
