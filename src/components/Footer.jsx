import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer({ t, lang }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF8F3] border-t border-[#1F2A2E]/10 py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Signature Logotype with Logo Image */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#E3A73B] shadow-sm bg-white p-0.5 shrink-0">
            <img src="/logo-192.png" width="192" height="192" alt="Dr. Momena Rubab Physiotherapy Clinic logo" loading="lazy" className="w-full h-full object-cover rounded-full" />
          </div>
          <div>
            <span className="font-script text-3xl font-bold tracking-wide text-[#1F2A2E] leading-none block">
              {lang === 'ur' ? 'ڈاکٹر مومنہ' : 'Momena'}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#3E6B63]">
              {t.nav.subheading}
            </span>
          </div>
        </div>

        {/* Center: Copyright & Orix Creative Credit */}
        <div className="text-center text-xs text-[#1F2A2E]/70 space-y-1">
          <p>{t.footer.rights}</p>
          <p className="text-[11px] opacity-75">
            {t.footer.credit}
          </p>
        </div>

        {/* Right: Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-white border border-[#1F2A2E]/15 text-[#1F2A2E] hover:bg-[#3E6B63] hover:text-white transition-all shadow-sm flex items-center gap-2 text-xs font-bold"
          aria-label="Back to top"
        >
          <span>{t.footer.backTop}</span>
          <ArrowUp className="w-4 h-4" />
        </button>

      </div>
    </footer>
  );
}
