import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Dumbbell, Stethoscope, Compass, ArrowRight } from 'lucide-react';

export default function Services({ onOpenBooking, t, lang }) {
  const servicesList = [
    {
      id: 1,
      title: t.services.s1Title,
      countTag: t.services.s1Count,
      description: t.services.s1Desc,
      icon: Dumbbell,
      badgeColor: 'bg-[#3E6B63]',
      iconColor: 'text-white',
      tagBg: 'bg-[#3E6B63]/10 text-[#3E6B63]',
    },
    {
      id: 2,
      title: t.services.s2Title,
      countTag: t.services.s2Count,
      description: t.services.s2Desc,
      icon: Stethoscope,
      badgeColor: 'bg-[#E3A73B]',
      iconColor: 'text-[#1F2A2E]',
      tagBg: 'bg-[#E3A73B]/20 text-[#1F2A2E]',
    },
    {
      id: 3,
      title: t.services.s3Title,
      countTag: t.services.s3Count,
      description: t.services.s3Desc,
      icon: Activity,
      badgeColor: 'bg-[#E4633F]',
      iconColor: 'text-white',
      tagBg: 'bg-[#E4633F]/10 text-[#E4633F]',
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F7F4EC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main Grid Layout: Left 3 Stacked Rows | Right Narrative Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Column: Stacked Interactive Service Rows */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs uppercase font-extrabold tracking-widest text-[#3E6B63] mb-2">
              {t.services.subtitle}
            </div>
            
            {servicesList.map((service, index) => {
              const IconComp = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: lang === 'ur' ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="group bg-white p-6 rounded-3xl border border-[#1F2A2E]/10 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  {/* Colored Circular Icon */}
                  <div className={`w-14 h-14 rounded-2xl ${service.badgeColor} flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <IconComp className={`w-7 h-7 ${service.iconColor}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="font-heading text-xl font-bold text-[#1F2A2E] group-hover:text-[#E4633F] transition-colors">
                        {service.title}
                      </h3>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${service.tagBg}`}>
                        {service.countTag}
                      </span>
                    </div>
                    <p className="text-sm text-[#1F2A2E]/75 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Narrative Headline & Human Approach */}
          <motion.div
            className="lg:col-span-5 bg-white p-8 sm:p-10 rounded-3xl border border-[#1F2A2E]/10 shadow-md flex flex-col justify-between"
            initial={{ opacity: 0, x: lang === 'ur' ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#3E6B63]/10 flex items-center justify-center text-[#3E6B63] mb-6">
                <Compass className="w-6 h-6" />
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1F2A2E] leading-tight mb-6">
                {t.services.title}
              </h2>

              <p className="text-base text-[#1F2A2E]/80 leading-relaxed mb-4">
                {t.services.desc1}
              </p>

              <p className="text-base text-[#1F2A2E]/80 leading-relaxed mb-8">
                {t.services.desc2}
              </p>
            </div>

            <button
              onClick={onOpenBooking}
              className="w-full py-4 rounded-2xl bg-[#3E6B63] text-white font-bold flex items-center justify-center gap-3 hover:bg-[#1F2A2E] transition-all duration-300 shadow-md group"
            >
              <span>{t.services.discussBtn}</span>
              <ArrowRight className={`w-5 h-5 transition-transform ${lang === 'ur' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </button>
          </motion.div>

        </div>

        {/* Closing Visual Anchor: Repeated Stat Numbers */}
        <motion.div 
          className="bg-[#1F2A2E] text-white p-8 sm:p-12 rounded-3xl shadow-xl grid grid-cols-1 sm:grid-cols-2 gap-8 text-center sm:text-start items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="text-xs uppercase font-extrabold tracking-widest text-[#E3A73B] mb-2">
              {t.services.trackRecord}
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold">
              {t.services.trackHeadline}
            </h3>
          </div>

          <div className="flex justify-center sm:justify-end items-center gap-8 sm:gap-12">
            <div>
              <div className="font-heading text-4xl sm:text-5xl font-extrabold text-[#E3A73B]">
                {t.stats.treatedNum}
              </div>
              <div className="text-xs uppercase tracking-wider text-white/70 mt-1 font-semibold">
                {t.stats.treatedLabel}
              </div>
            </div>
            <div className="h-12 w-px bg-white/20"></div>
            <div>
              <div className="font-heading text-4xl sm:text-5xl font-extrabold text-[#E4633F]">
                {t.stats.expNum}
              </div>
              <div className="text-xs uppercase tracking-wider text-white/70 mt-1 font-semibold">
                {t.stats.expLabel}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
