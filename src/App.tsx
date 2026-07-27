import React, { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { About } from './components/About';
import { Services } from './components/Services';
import { Packages } from './components/Packages';
import { Portfolio } from './components/Portfolio';
import { Equipment } from './components/Equipment';
import { Reviews } from './components/Reviews';
import { BookingSection } from './components/BookingSection';
import { InstagramFeed } from './components/InstagramFeed';
import { WhatsAppCTA } from './components/WhatsAppCTA';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { AdminPanel } from './components/AdminPanel';
import { AppProvider } from './context/AppContext';

function MainApp() {
  const [loading, setLoading] = useState(true);
  const [selectedPackageId, setSelectedPackageId] = useState<string>('pkg-premium');
  const [customBookingText, setCustomBookingText] = useState<string>('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const handleScrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToPortfolio = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForBooking = (serviceTitle: string) => {
    setCustomBookingText(`Inquiry specifically for: ${serviceTitle}`);
    handleScrollToBooking();
  };

  const handleSelectPackageForBooking = (packageId: string, customText?: string) => {
    setSelectedPackageId(packageId);
    if (customText) {
      setCustomBookingText(customText);
    }
    handleScrollToBooking();
  };

  return (
    <div className="min-h-screen bg-[#07080d] text-gray-100 selection:bg-[#00f0ff] selection:text-black font-sans antialiased">
      {/* Loading Screen */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Main Website Structure */}
      <Navbar
        onBookClick={handleScrollToBooking}
        onAdminClick={() => setShowAdminPanel(true)}
      />

      <main>
        {/* HERO SECTION */}
        <Hero
          onBookClick={handleScrollToBooking}
          onPortfolioClick={handleScrollToPortfolio}
        />

        {/* ABOUT SECTION */}
        <About />

        {/* SERVICES SECTION */}
        <Services onSelectServiceForBooking={handleSelectServiceForBooking} />

        {/* PACKAGES SECTION */}
        <Packages onSelectPackageForBooking={handleSelectPackageForBooking} />

        {/* PORTFOLIO SECTION (TAB 1 VIDEOS & TAB 2 PHOTOS) */}
        <Portfolio />

        {/* EQUIPMENT SECTION */}
        <Equipment />

        {/* CUSTOMER REVIEWS SECTION */}
        <Reviews />

        {/* EVENT BOOKING SECTION */}
        <BookingSection
          preselectedPackageId={selectedPackageId}
          customPackageText={customBookingText}
        />

        {/* INSTAGRAM SECTION */}
        <InstagramFeed />

        {/* WHATSAPP SECTION */}
        <WhatsAppCTA />

        {/* FAQ SECTION */}
        <FAQ />
      </main>

      {/* FOOTER */}
      <Footer onAdminClick={() => setShowAdminPanel(true)} />

      {/* FLOATING CONTROLS & AUDIO PLAYER */}
      <AudioPlayerBar />
      <FloatingControls />

      {/* ADMIN PANEL OVERLAY */}
      {showAdminPanel && (
        <AdminPanel onClose={() => setShowAdminPanel(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
