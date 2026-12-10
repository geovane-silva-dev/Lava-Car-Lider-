import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { BrandExperience } from './components/BrandExperience';
import { Sustainability } from './components/Sustainability';
import { Services } from './components/Services';
import { Differentials } from './components/Differentials';
import { BeforeAfter } from './components/BeforeAfter';
import { Gallery } from './components/Gallery';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { CTASection } from './components/CTASection';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { QuoteModal, QuoteContext } from './components/QuoteModal';
import { CommercialWashModal } from './components/CommercialWashModal';
import { DetailedWashModal } from './components/DetailedWashModal';
import { InteriorHygieneModal } from './components/InteriorHygieneModal';
import { PolishingModal } from './components/PolishingModal';
import { MotoWashModal } from './components/MotoWashModal';
import { AdditionalServicesModal } from './components/AdditionalServicesModal';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isCommercialModalOpen, setIsCommercialModalOpen] = useState(false);
  const [isDetailedModalOpen, setIsDetailedModalOpen] = useState(false);
  const [isInteriorModalOpen, setIsInteriorModalOpen] = useState(false);
  const [isPolishingModalOpen, setIsPolishingModalOpen] = useState(false);
  const [isMotoModalOpen, setIsMotoModalOpen] = useState(false);
  const [isAdditionalModalOpen, setIsAdditionalModalOpen] = useState(false);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<string>('');
  const [quoteContext, setQuoteContext] = useState<QuoteContext>('general');

  const handleOpenQuoteModal = (serviceName?: string, context: QuoteContext = 'general') => {
    setSelectedServiceForModal(serviceName || '');
    setQuoteContext(context);
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setSelectedServiceForModal('');
    setQuoteContext('general');
  };

  const handleRequestCommercialPackageQuote = (packageLabel: string) => {
    setIsCommercialModalOpen(false);
    handleOpenQuoteModal(packageLabel, 'commercial');
  };

  const handleRequestDetailedPackageQuote = (packageLabel: string) => {
    setIsDetailedModalOpen(false);
    handleOpenQuoteModal(packageLabel, 'detailed');
  };

  const handleRequestInteriorPackageQuote = (packageLabel: string) => {
    setIsInteriorModalOpen(false);
    handleOpenQuoteModal(packageLabel, 'interior');
  };

  const handleRequestPolishingPackageQuote = (packageLabel: string) => {
    setIsPolishingModalOpen(false);
    handleOpenQuoteModal(packageLabel, 'polishing');
  };

  const handleRequestMotoPackageQuote = (packageLabel: string) => {
    setIsMotoModalOpen(false);
    handleOpenQuoteModal(packageLabel, 'moto');
  };

  const handleRequestAdditionalServiceQuote = (itemName: string) => {
    setIsAdditionalModalOpen(false);
    handleOpenQuoteModal(itemName, 'additional');
  };

  return (
    <div className="min-h-screen bg-[#090A0C] text-zinc-100 flex flex-col font-sans selection:bg-[#DC2626] selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 3. Sobre a Lava Car Líder */}
        <About onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 4. Pausa de Marca / Experiência (DESDE 1992) */}
        <BrandExperience />

        {/* 5. 1º Lava Car Autossustentável do Sul do Brasil */}
        <Sustainability />

        {/* 6. Serviços */}
        <Services
          onSelectService={(service) => handleOpenQuoteModal(service, 'service')}
          onOpenCommercialWash={() => setIsCommercialModalOpen(true)}
          onOpenDetailedWash={() => setIsDetailedModalOpen(true)}
          onOpenInteriorHygiene={() => setIsInteriorModalOpen(true)}
          onOpenPolishing={() => setIsPolishingModalOpen(true)}
          onOpenMotoWash={() => setIsMotoModalOpen(true)}
          onOpenAdditionalServices={() => setIsAdditionalModalOpen(true)}
        />

        {/* 6. Diferenciais */}
        <Differentials />

        {/* 7. Comparativo Antes e Depois */}
        <BeforeAfter onOpenQuoteModal={(service) => handleOpenQuoteModal(service)} />

        {/* 8. Galeria */}
        <Gallery />

        {/* 8. Processo de Atendimento */}
        <Process onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 9. Depoimentos */}
        <Testimonials />

        {/* 10. CTA Final */}
        <CTASection onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 11. Localização */}
        <Location />
      </main>

      {/* 12. Footer */}
      <Footer />

      {/* 13. WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* 14. Commercial Wash Models Modal (Lavação 1.0 a 3.0) */}
      <CommercialWashModal
        isOpen={isCommercialModalOpen}
        onClose={() => setIsCommercialModalOpen(false)}
        onRequestQuote={handleRequestCommercialPackageQuote}
      />

      {/* 15. Detailed Wash Models Modal (Lavação 4.0, Tratamento Master, Tratamento Detalhado) */}
      <DetailedWashModal
        isOpen={isDetailedModalOpen}
        onClose={() => setIsDetailedModalOpen(false)}
        onRequestQuote={handleRequestDetailedPackageQuote}
      />

      {/* 16. Interior Hygiene Models Modal (Tratamento Pro, Tratamento Pro V6) */}
      <InteriorHygieneModal
        isOpen={isInteriorModalOpen}
        onClose={() => setIsInteriorModalOpen(false)}
        onRequestQuote={handleRequestInteriorPackageQuote}
      />

      {/* 17. Polishing Models Modal (Bronze, Titanium, Ouro, Headlight Crystal, Acid Crystal) */}
      <PolishingModal
        isOpen={isPolishingModalOpen}
        onClose={() => setIsPolishingModalOpen(false)}
        onRequestQuote={handleRequestPolishingPackageQuote}
      />

      {/* 18. Moto Wash Models Modal (Moto Ride, Perfect Ride) */}
      <MotoWashModal
        isOpen={isMotoModalOpen}
        onClose={() => setIsMotoModalOpen(false)}
        onRequestQuote={handleRequestMotoPackageQuote}
      />

      {/* 19. Additional & Individual Services Modal */}
      <AdditionalServicesModal
        isOpen={isAdditionalModalOpen}
        onClose={() => setIsAdditionalModalOpen(false)}
        onRequestQuote={handleRequestAdditionalServiceQuote}
      />

      {/* 20. Interactive Quote / Agendamento Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuoteModal}
        preselectedService={selectedServiceForModal}
        quoteContext={quoteContext}
      />
    </div>
  );
}
