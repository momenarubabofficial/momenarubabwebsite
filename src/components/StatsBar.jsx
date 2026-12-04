import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Smile } from 'lucide-react';

export default function StatsBar({ t }) {
  const stats = [
    {
      id: 1,
      number: t.stats.treatedNum,
      label: t.stats.treatedLabel,
      subtext: t.stats.treatedSub,
      icon: Users,
      color: 'text-[#3E6B63]',
      bgColor: 'bg-[#3E6B63]/10',
    },
    {
      id: 2,
      number: t.stats.expNum,
      label: t.stats.expLabel,
      subtext: t.stats.expSub,
      icon: Award,
      color: 'text-[#E3A73B]',
      bgColor: 'bg-[#E3A73B]/15',
    },
    {
      id: 3,
      number: t.stats.satisfactionNum,
      label: t.stats.satisfactionLabel,
      subtext: t.stats.satisfactionSub,
      icon: Smile,
      color: 'text-[#E4633F]',
      bgColor: 'bg-[#E4633F]/10',
    },
  ];

  return (
    <section className="py-6 border-y border-[#1F2A2E]/10 bg-white/40 backdrop-blur-sm my-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-[#1F2A2E]/5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-2xl ${stat.bgColor} flex items-center justify-center shrink-0`}>
                  <IconComponent className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <div className="font-heading text-3xl font-extrabold text-[#1F2A2E] leading-tight">
                    {stat.number}
                  </div>
                  <div className="text-sm font-bold text-[#1F2A2E]">{stat.label}</div>
                  <div className="text-xs text-[#1F2A2E]/60">{stat.subtext}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
