import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Calendar, Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { CLINIC } from '../config/contact';

export default function Navbar({ onOpenBooking, lang = 'en', onToggleLang, t }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const safeT = t || {
    nav: {
      services: 'Services',
      caseStudies: 'Case Studies',
      testimonials: 'Testimonials',
      bookConsult: 'Book Consult',
      subheading: 'DPT · Physiotherapy',
    }
  };

  const navLinks = [
    { name: safeT.nav.services, href: '#services' },
    { name: safeT.nav.caseStudies, href: '#case-studies' },
    { name: safeT.nav.testimonials, href: '#testimonials' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F4EC]/90 backdrop-blur-md border-b border-[#1F2A2E]/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
        
        {/* Left: Script Logotype with Logo Image */}
        <a href="#" className="group flex items-center gap-3">
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#E3A73B] shadow-sm transition-transform duration-300 group-hover:scale-105 bg-white p-0.5 shrink-0">
            <img src="/logo-192.png" width="192" height="192" alt="Dr. Momena Rubab Physiotherapy Clinic logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="flex flex-col">
            <span className="font-script text-3xl font-bold tracking-wide text-[#1F2A2E] leading-none group-hover:text-[#E4633F] transition-colors">
              {lang === 'ur' ? 'ڈاکٹر مومنہ' : 'Momena'}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#3E6B63]">
              {safeT.nav.subheading}
            </span>
          </div>
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 bg-[#1F2A2E]/5 p-1.5 rounded-full border border-[#1F2A2E]/10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-5 py-2 rounded-full text-sm font-semibold text-[#1F2A2E] hover:text-[#E4633F] hover:bg-white/80 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: Actions (Language Switcher + Phone + Book CTA) */}
        <div className="hidden sm:flex items-center gap-3">
          
          {/* Language Switcher Pill Toggle */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#1F2A2E]/15 text-xs font-bold text-[#1F2A2E] hover:bg-[#3E6B63] hover:text-white transition-all shadow-sm group"
            title="Switch Language / زبان تبدیل کریں"
          >
            <Globe className="w-4 h-4 text-[#3E6B63] group-hover:text-white transition-colors" />
            <span className={lang === 'en' ? 'font-extrabold text-[#E4633F] group-hover:text-white' : 'opacity-60'}>EN</span>
            <span className="opacity-40">|</span>
            <span className={lang === 'ur' ? 'font-extrabold text-[#E4633F] group-hover:text-white' : 'opacity-60'}>اردو</span>
          </button>

          {/* Phone Quick Call */}
          <a
            href={`tel:${CLINIC.phoneIntl}`}
            aria-label="Call Dr. Momena Rubab"
            className="w-11 h-11 rounded-full bg-white border border-[#1F2A2E]/15 flex items-center justify-center text-[#1F2A2E] hover:bg-[#3E6B63] hover:text-white hover:border-[#3E6B63] transition-all duration-300 shadow-sm"
            title={`Call ${CLINIC.phoneDisplay}`}
          >
            <Phone className="w-4 h-4" />
          </a>

          {/* Book Appointment CTA Button */}
          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 rounded-full bg-[#E4633F] text-white text-sm font-bold flex items-center gap-2 hover:bg-[#1F2A2E] transition-all duration-300 shadow-sm group"
          >
            <Calendar className="w-4 h-4" />
            <span>{safeT.nav.bookConsult}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Actions & Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          {/* Mobile Language Switcher */}
          <button
            onClick={onToggleLang}
            className="px-3 py-1.5 rounded-full bg-white border border-[#1F2A2E]/15 text-xs font-bold text-[#1F2A2E]"
          >
            {lang === 'en' ? 'اردو' : 'EN'}
          </button>

          <a
            href={`tel:${CLINIC.phoneIntl}`}
            className="w-9 h-9 rounded-full bg-white border border-[#1F2A2E]/15 flex items-center justify-center text-[#1F2A2E]"
            aria-label="Call clinic"
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white border border-[#1F2A2E]/10 text-[#1F2A2E]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 0.98, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#F7F4EC] border-b border-[#1F2A2E]/10 px-6 py-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold text-[#1F2A2E] hover:text-[#E4633F] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-[#1F2A2E]/10 my-2" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-full bg-[#E4633F] text-white font-bold flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                <span>{safeT.nav.bookConsult}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
