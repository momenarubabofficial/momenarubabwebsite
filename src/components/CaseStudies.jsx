import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Activity, Zap, TrendingUp, ArrowUpRight } from 'lucide-react';
import momenaPortrait from '../assets/momena-portrait.jpg';

export default function CaseStudies({ onOpenBooking, t }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const cases = [
    {
      id: 1,
      title: t.cases.c1Title,
      category: t.cases.c1Category,
      patientType: t.cases.c1Patient,
      timeline: t.cases.c1Timeline,
      bgClass: 'bg-[#3E6B63] text-white',
      badgeBg: 'bg-white/20 text-white',
      accentColor: 'text-[#E3A73B]',
      icon: TrendingUp,
      image: '/physio-session.jpg',
      metrics: [
        { label: t.cases.c1M1Label, value: t.cases.c1M1Value },
        { label: t.cases.c1M2Label, value: t.cases.c1M2Value },
      ],
      description: t.cases.c1Desc,
    },
    {
      id: 2,
      title: t.cases.c2Title,
      category: t.cases.c2Category,
      patientType: t.cases.c2Patient,
      timeline: t.cases.c2Timeline,
      bgClass: 'bg-[#E3A73B] text-[#1F2A2E]',
      badgeBg: 'bg-[#1F2A2E]/10 text-[#1F2A2E]',
      accentColor: 'text-[#3E6B63]',
      icon: Activity,
      image: momenaPortrait,
      metrics: [
        { label: t.cases.c2M1Label, value: t.cases.c2M1Value },
        { label: t.cases.c2M2Label, value: t.cases.c2M2Value },
      ],
      description: t.cases.c2Desc,
    },
    {
      id: 3,
      title: t.cases.c3Title,
      category: t.cases.c3Category,
      patientType: t.cases.c3Patient,
      timeline: t.cases.c3Timeline,
      bgClass: 'bg-[#E4633F] text-white',
      badgeBg: 'bg-white/20 text-white',
      accentColor: 'text-[#E3A73B]',
      icon: Zap,
      image: '/physio-session.jpg',
      metrics: [
        { label: t.cases.c3M1Label, value: t.cases.c3M1Value },
        { label: t.cases.c3M2Label, value: t.cases.c3M2Value },
      ],
      description: t.cases.c3Desc,
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % cases.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + cases.length) % cases.length);
  };

  return (
    <section id="case-studies" className="py-16 sm:py-24 bg-[#F7F4EC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header & Arrow Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-block text-xs uppercase font-extrabold tracking-widest text-[#3E6B63] mb-2">
              {t.cases.subtitle}
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#1F2A2E]">
              {t.cases.title}
            </h2>
            <p className="text-base text-[#1F2A2E]/70 mt-2 max-w-xl">
              {t.cases.desc}
            </p>
          </div>

          {/* Carousel Control Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-white border border-[#1F2A2E]/15 flex items-center justify-center text-[#1F2A2E] hover:bg-[#1F2A2E] hover:text-white transition-all shadow-sm"
              aria-label="Previous case study"
            >
              <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-white border border-[#1F2A2E]/15 flex items-center justify-center text-[#1F2A2E] hover:bg-[#1F2A2E] hover:text-white transition-all shadow-sm"
              aria-label="Next case study"
            >
              <ChevronRight className="w-6 h-6 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Cards Grid / Stack */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((item, index) => {
            const IconComp = item.icon;
            const isFeatured = index === activeIndex;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ 
                  y: -10, 
                  rotate: index % 2 === 0 ? 1.5 : -1.5,
                  transition: { duration: 0.3 }
                }}
                className={`rounded-3xl p-8 flex flex-col justify-between shadow-xl cursor-pointer transition-all duration-300 ${item.bgClass} ${
                  isFeatured ? 'ring-4 ring-[#1F2A2E]' : 'opacity-95'
                }`}
                onClick={() => setActiveIndex(index)}
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${item.badgeBg}`}>
                      {item.category}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Patient info */}
                  <h3 className="font-heading text-2xl font-bold mb-2 leading-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs uppercase font-extrabold tracking-wider opacity-80 mb-4">
                    {item.patientType}
                  </p>

                  <p className="text-sm leading-relaxed opacity-90 mb-6">
                    {item.description}
                  </p>

                  {/* Mock Metrics / Outcome Visual Block */}
                  <div className="bg-black/10 backdrop-blur-sm p-4 rounded-2xl mb-6 grid grid-cols-2 gap-3">
                    {item.metrics.map((m, i) => (
                      <div key={i}>
                        <div className="text-[10px] uppercase font-bold tracking-wider opacity-70">
                          {m.label}
                        </div>
                        <div className="font-heading text-lg font-bold">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="pt-4 border-t border-current/15 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-90">
                    {item.timeline}
                  </span>
                  <button 
                    onClick={onOpenBooking}
                    className="w-9 h-9 rounded-full bg-white text-[#1F2A2E] flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
                    aria-label="View case protocol details"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
