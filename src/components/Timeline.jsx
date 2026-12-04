import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Stethoscope, Trophy } from 'lucide-react';

export default function Timeline() {
  const experiences = [
    {
      id: 1,
      role: 'Lead Physical Therapist & Founder',
      setting: 'Momena Motion Rehab & Performance Clinic',
      period: '2022 — Present',
      dotColor: 'bg-[#3E6B63]',
      ringColor: 'ring-[#3E6B63]/30',
      badge: 'Private Practice',
      icon: Briefcase,
      description: 'Heading a specialized outpatient facility focused on high-performance athletic conditioning, posture realignment, and advanced dry-needling spinal therapies.',
    },
    {
      id: 2,
      role: 'Senior Sports Rehabilitation Specialist',
      setting: 'Apex Sports Performance & Ortho Center',
      period: '2019 — 2022',
      dotColor: 'bg-[#E3A73B]',
      ringColor: 'ring-[#E3A73B]/40',
      badge: 'Sports Clinic',
      icon: Trophy,
      description: 'Managed post-injury rehabilitation for professional football, tennis, and track athletes, implementing bio-mechanical video gait analysis and return-to-play testing.',
    },
    {
      id: 3,
      role: 'Clinical Physical Therapist',
      setting: 'Shaukat Khanum & Combined Military Hospital (CMH)',
      period: '2017 — 2019',
      dotColor: 'bg-[#E4633F]',
      ringColor: 'ring-[#E4633F]/30',
      badge: 'Hospital & In-Patient',
      icon: Building2,
      description: 'Provided acute post-operative therapy for joint replacement, orthopedic traumas, and neurological rehabilitation in fast-paced inpatient ward environments.',
    },
    {
      id: 4,
      role: 'Doctor of Physical Therapy (DPT) Residency',
      setting: 'University Institute of Physical Therapy (UIPT)',
      period: '2015 — 2017',
      dotColor: 'bg-[#3E6B63]',
      ringColor: 'ring-[#3E6B63]/30',
      badge: 'Clinical Residency',
      icon: Stethoscope,
      description: 'Completed comprehensive 5-year Doctor of Physical Therapy degree with honors, specializing in musculoskeletal assessment and manual therapy techniques.',
    },
  ];

  return (
    <section id="timeline" className="py-16 sm:py-24 bg-[#FAF8F3] relative overflow-hidden border-t border-[#1F2A2E]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block text-xs uppercase font-extrabold tracking-widest text-[#E4633F] mb-3">
            Career Journey
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#1F2A2E] leading-tight mb-4">
            My Work Experience
          </h2>
          <p className="text-base text-[#1F2A2E]/70">
            A decade of dedicated clinical practice spanning leading hospitals, elite sports centers, and private movement rehabilitation care.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-[#1F2A2E]/15 transform sm:-translate-x-1/2"></div>

          <div className="space-y-12 sm:space-y-16">
            {experiences.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Colored Dot Marker */}
                  <div className="absolute left-4 sm:left-1/2 top-1 transform -translate-x-1/2 z-10">
                    <div className={`w-8 h-8 rounded-full ${item.dotColor} text-white flex items-center justify-center ring-4 ${item.ringColor} shadow-md`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-8 w-full">
                    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1F2A2E]/10 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                      
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#1F2A2E]/5 text-[#1F2A2E]">
                          {item.period}
                        </span>
                        <span className="text-xs font-bold tracking-wide text-[#3E6B63] uppercase">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-bold text-[#1F2A2E] mb-1">
                        {item.role}
                      </h3>

                      <div className="text-sm font-semibold text-[#E4633F] mb-4">
                        {item.setting}
                      </div>

                      <p className="text-sm text-[#1F2A2E]/75 leading-relaxed">
                        {item.description}
                      </p>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
