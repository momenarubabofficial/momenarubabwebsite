import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import WhatsAppFloat from './components/WhatsAppFloat';
import { translations } from './locales/translations';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [lang, setLang] = useState('en');

  const handleOpenBooking = () => setIsBookingOpen(true);
  const handleCloseBooking = () => setIsBookingOpen(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.title = t.seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.seo.description);
  }, [lang, t]);

  return (
    /* Outer framing device: Thick Mustard Gold (#E3A73B) Picture Mat Frame */
    <div className={`frame-wrapper min-h-screen ${lang === 'ur' ? 'font-sans' : ''}`}>
      
      {/* Inner Off-White / Cream (#F7F4EC) Canvas Container with rounded corners & shadow */}
      <div className="canvas-container relative flex flex-col justify-between">
        
        {/* Navigation Bar with Language Switcher */}
        <Navbar 
          onOpenBooking={handleOpenBooking} 
          lang={lang} 
          onToggleLang={toggleLanguage} 
          t={t} 
        />

        {/* Main Content Sections */}
        <main className="flex-grow">
          {/* 1. Hero Section */}
          <Hero onOpenBooking={handleOpenBooking} t={t} lang={lang} />

          {/* 2. Stats Bar Section */}
          <StatsBar t={t} lang={lang} />

          {/* 3. Services / "What Do I Help With?" Section */}
          <Services onOpenBooking={handleOpenBooking} t={t} lang={lang} />

          {/* 4. Case Highlights / "My Latest Success Stories" Section */}
          <CaseStudies onOpenBooking={handleOpenBooking} t={t} />

          {/* 5. Patient Testimonials / "People Talk About Us" Section */}
          <Testimonials t={t} lang={lang} />

          {/* 6. Contact / CTA Section */}
          <Contact onOpenBooking={handleOpenBooking} t={t} lang={lang} />
        </main>

        {/* Footer */}
        <Footer t={t} lang={lang} />

        {/* Interactive Consultation Booking Modal */}
        <ContactModal isOpen={isBookingOpen} onClose={handleCloseBooking} t={t} lang={lang} />

        {/* Floating WhatsApp chat button */}
        <WhatsAppFloat t={t} lang={lang} />

      </div>

    </div>
  );
}
