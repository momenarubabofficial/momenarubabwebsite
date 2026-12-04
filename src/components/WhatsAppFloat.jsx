import React from 'react';
import { motion } from 'framer-motion';
import { WhatsAppIcon } from './BrandIcons';
import { whatsappLink } from '../config/contact';

export default function WhatsAppFloat({ t, lang }) {
  const isRtl = lang === 'ur';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 18 }}
      className={`fixed bottom-6 ${isRtl ? 'left-6' : 'right-6'} z-40`}
    >
      <motion.a
        href={whatsappLink(t.whatsapp.prefill)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp.label}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#2EE07A] to-[#128C4B] text-white ring-4 ring-white shadow-[0_10px_30px_-6px_rgba(18,140,75,0.65)] focus:outline-none focus-visible:ring-[#E3A73B]"
      >
        {/* Soft pulsing halo */}
        <span className="pointer-events-none absolute -inset-1 rounded-full bg-[#25D366]/40 animate-[wa-pulse_2.4s_ease-out_infinite]" />

        <WhatsAppIcon className="relative h-8 w-8 drop-shadow-sm" />

        {/* Hover label (desktop) */}
        <span
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-full ml-4' : 'right-full mr-4'} hidden sm:block whitespace-nowrap rounded-full bg-[#1F2A2E] px-4 py-2 text-sm font-semibold text-white shadow-lg opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100`}
        >
          {t.whatsapp.cta}
        </span>
      </motion.a>

      <style>{`
        @keyframes wa-pulse {
          0%   { transform: scale(1);   opacity: 0.7; }
          80%  { transform: scale(1.6); opacity: 0; }
          100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
    </motion.div>
  );
}
