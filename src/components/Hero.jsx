import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowDownRight, CheckCircle2 } from 'lucide-react';
import momenaPortrait from '../assets/momena-portrait.jpg';

export default function Hero({ onOpenBooking, t, lang }) {
  return (
    <section className="relative pt-8 pb-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Hero Copy */}
          <motion.div 
            className="lg:col-span-7 flex flex-col items-start text-start z-10"
            initial={{ opacity: 0, x: lang === 'ur' ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >

            {/* Main Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1F2A2E] leading-[1.1] tracking-tight mb-6">
              {t.hero.greeting}{' '}
              <span className="relative inline-block text-[#3E6B63]">
                {t.hero.name}
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E3A73B]" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 9C50 3 150 2 198 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            {/* Supporting Philosophy Text */}
            <p className="text-lg sm:text-xl text-[#1F2A2E]/80 font-normal leading-relaxed max-w-2xl mb-8">
              {t.hero.subtext}
            </p>

            {/* Philosophy Bullet Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 w-full max-w-xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2A2E]">
                <CheckCircle2 className="w-5 h-5 text-[#3E6B63] shrink-0" />
                <span>{t.hero.bullet1}</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2A2E]">
                <CheckCircle2 className="w-5 h-5 text-[#3E6B63] shrink-0" />
                <span>{t.hero.bullet2}</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2A2E]">
                <CheckCircle2 className="w-5 h-5 text-[#3E6B63] shrink-0" />
                <span>{t.hero.bullet3}</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2A2E]">
                <CheckCircle2 className="w-5 h-5 text-[#3E6B63] shrink-0" />
                <span>{t.hero.bullet4}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 rounded-full bg-[#1F2A2E] text-white font-bold text-base hover:bg-[#E4633F] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-3 group"
              >
                <span>{t.hero.btnPrimary}</span>
                <ArrowDownRight className={`w-5 h-5 transition-transform duration-300 group-hover:rotate-45 ${lang === 'ur' ? 'rotate-90' : ''}`} />
              </button>
              
              <a
                href="#services"
                className="px-8 py-4 rounded-full bg-white border-2 border-[#1F2A2E]/15 text-[#1F2A2E] font-bold text-base hover:border-[#3E6B63] hover:text-[#3E6B63] transition-all duration-300"
              >
                {t.hero.btnSecondary}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Hero Portrait with Organic Teal Brushstroke */}
          <motion.div
            className="lg:col-span-5 relative flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          >
            {/* Container for Photo & Badges */}
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              
              {/* Organic Teal Brushstroke Background Accent SVG */}
              <div className="absolute inset-0 -m-6 sm:-m-8 z-0">
                <svg viewBox="0 0 500 500" className="w-full h-full text-[#3E6B63] opacity-90 drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
                  <path fill="currentColor" d="M381.5,317.5Q347,385,274.5,417.5Q202,450,138,397.5Q74,345,61.5,263.5Q49,182,112.5,123.5Q176,65,263.5,69.5Q351,74,383.5,162Q416,250,381.5,317.5Z" />
                </svg>
              </div>

              {/* Secondary Mustard Accent Blob */}
              <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-[#E3A73B] rounded-full filter blur-2xl opacity-40 z-0"></div>

              {/* Main Portrait Image Card */}
              <div className="relative z-10 w-[85%] h-[85%] rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white">
                <img
                  src={momenaPortrait}
                  onError={(e) => { e.target.onerror = null; e.target.src = '/momena-portrait.jpeg'; }}
                  alt="Dr. Momena Rubab, physiotherapist (DPT) in Sargodha"
                  width="768"
                  height="795"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Circular Badge 1: 9+ Years Experience */}
              <motion.div
                className="absolute top-4 -right-2 sm:-right-4 z-20 bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-[#1F2A2E]/10 flex items-center gap-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <div className="w-10 h-10 rounded-full bg-[#E3A73B] flex items-center justify-center text-[#1F2A2E] font-bold text-lg">
                  {lang === 'ur' ? '۹+' : '9+'}
                </div>
                <div>
                  <p className="text-xs uppercase font-extrabold tracking-wider text-[#1F2A2E]">{t.hero.yearsBadge}</p>
                  <p className="text-xs font-medium text-[#1F2A2E]/70">{t.hero.yearsSub}</p>
                </div>
              </motion.div>

              {/* Circular Badge 2: DPT & Sports Rehab Stamp Badge */}
              <motion.div
                className="absolute -bottom-4 -left-2 sm:-left-4 z-20 bg-[#1F2A2E] text-white p-3 sm:p-4 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <div className="w-10 h-10 rounded-full bg-[#E4633F] flex items-center justify-center text-white">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{t.hero.certTitle}</p>
                  <p className="text-[11px] text-white/80">{t.hero.certSub}</p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
