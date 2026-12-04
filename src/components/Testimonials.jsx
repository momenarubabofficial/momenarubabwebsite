import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Heart } from 'lucide-react';

export default function Testimonials({ t }) {
  const testimonials = [
    {
      id: 1,
      name: t.testimonials.t1Name,
      role: t.testimonials.t1Role,
      condition: t.testimonials.t1Condition,
      quote: t.testimonials.t1Quote,
      rating: 5,
      badgeColor: 'bg-[#3E6B63] text-white',
    },
    {
      id: 2,
      name: t.testimonials.t2Name,
      role: t.testimonials.t2Role,
      condition: t.testimonials.t2Condition,
      quote: t.testimonials.t2Quote,
      rating: 5,
      badgeColor: 'bg-[#E3A73B] text-[#1F2A2E]',
    },
    {
      id: 3,
      name: t.testimonials.t3Name,
      role: t.testimonials.t3Role,
      condition: t.testimonials.t3Condition,
      quote: t.testimonials.t3Quote,
      rating: 5,
      badgeColor: 'bg-[#E4633F] text-white',
    },
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-[#FAF8F3] relative overflow-hidden border-t border-[#1F2A2E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Centered Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E3A73B]/20 text-[#1F2A2E] text-xs font-bold uppercase tracking-wider mb-3">
            <Heart className="w-4 h-4 text-[#E4633F] fill-current" />
            <span>{t.testimonials.subtitle}</span>
          </div>
          
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#1F2A2E] leading-tight mb-4">
            {t.testimonials.title}
          </h2>
          
          <p className="text-base text-[#1F2A2E]/70">
            {t.testimonials.desc}
          </p>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-6">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative bg-white rounded-3xl p-8 pt-12 border border-[#1F2A2E]/10 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Overlapping quote badge */}
              <div className="absolute -top-7 start-8">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 border-white shadow-md ${item.badgeColor}`}>
                  <Quote className="w-6 h-6 fill-current" />
                </div>
              </div>

              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-[#E3A73B] mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote Body */}
                <p className="text-sm sm:text-base text-[#1F2A2E]/85 italic leading-relaxed mb-6">
                  "{item.quote}"
                </p>
              </div>

              {/* Patient Profile Footer */}
              <div className="pt-4 border-t border-[#1F2A2E]/10 flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-bold text-base text-[#1F2A2E]">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#1F2A2E]/60 font-medium">
                    {item.role}
                  </p>
                </div>

                <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full ${item.badgeColor}`}>
                  {item.condition}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
