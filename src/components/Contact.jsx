import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageSquare, ArrowUpRight, Navigation } from 'lucide-react';
import { CLINIC, whatsappLink } from '../config/contact';
import { WhatsAppIcon, InstagramIcon, FacebookIcon, TikTokIcon } from './BrandIcons';

export default function Contact({ onOpenBooking, t, lang }) {
  const quickLinks = [
    { name: t.nav.services, href: '#services' },
    { name: t.nav.caseStudies, href: '#case-studies' },
    { name: t.nav.testimonials, href: '#testimonials' },
  ];

  const socials = [
    { name: 'Instagram', href: CLINIC.socials.instagram, Icon: InstagramIcon },
    { name: 'Facebook', href: CLINIC.socials.facebook, Icon: FacebookIcon },
    { name: 'TikTok', href: CLINIC.socials.tiktok, Icon: TikTokIcon },
  ];

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F7F4EC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main CTA Panel */}
        <motion.div
          className="bg-[#1F2A2E] text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden border border-white/10"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E3A73B]/10 rounded-full filter blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E4633F]/10 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Column: Big Headline & Coral Underlined Link */}
            <div className="lg:col-span-7 space-y-6 text-start">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#E3A73B] text-xs font-bold uppercase tracking-wider">
                <MessageSquare className="w-4 h-4" />
                <span>{t.contact.subtitle}</span>
              </div>

              <h2 className="font-heading text-4xl sm:text-6xl font-extrabold text-white leading-tight">
                {t.contact.titleLine1} <br />
                <span className="text-[#E3A73B] underline decoration-[#E4633F] underline-offset-8">
                  {t.contact.titleLine2}
                </span>
              </h2>

              <p className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
                {t.contact.desc}
              </p>

              {/* Coral Underlined Link-style CTA */}
              <div className="pt-4">
                <button
                  onClick={onOpenBooking}
                  className="group inline-flex items-center gap-3 text-2xl sm:text-3xl font-extrabold text-[#E4633F] hover:text-white transition-colors duration-300 relative"
                >
                  <span className="border-b-4 border-[#E4633F] group-hover:border-white pb-1 transition-colors">
                    {t.contact.cta}
                  </span>
                  <ArrowUpRight className={`w-8 h-8 transition-transform duration-300 group-hover:-translate-y-1 ${lang === 'ur' ? 'rotate-[-90deg] group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </button>
              </div>
            </div>

            {/* Right Column: Info Panel & Repeated Nav Links */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/15 space-y-6">
              <h3 className="font-heading text-xl font-bold text-[#E3A73B] mb-4">
                {t.contact.panelTitle}
              </h3>

              {/* Contact Info Items */}
              <div className="space-y-4 text-sm text-white/90">
                
                {/* Address -> Google Maps */}
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 -m-2 p-2 rounded-2xl hover:bg-white/10 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#E3A73B]/20 text-[#E3A73B] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-white">{t.contact.locationTitle}</span>
                    <span className="block">{t.contact.location}</span>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#E3A73B] group-hover:underline">
                      <Navigation className="w-3.5 h-3.5" />
                      {t.contact.openMaps}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#3E6B63]/30 text-[#3E6B63] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <span className="font-bold block text-white">{t.contact.phoneTitle}</span>
                    <a href={`tel:${CLINIC.phoneIntl}`} dir="ltr" className="hover:text-[#E3A73B] transition-colors">
                      {CLINIC.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-white">{t.contact.whatsappTitle}</span>
                    <a
                      href={whatsappLink(t.whatsapp.prefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5A] transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      {t.whatsapp.cta}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-white">{t.contact.hoursTitle}</span>
                    <span>{t.contact.hours}</span>
                  </div>
                </div>

              </div>

              {/* Social Profiles */}
              <div className="pt-4 border-t border-white/15">
                <span className="text-xs uppercase font-bold text-white/60 tracking-wider block mb-3">
                  {t.contact.followTitle}
                </span>
                <div className="flex gap-2">
                  {socials.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E3A73B] hover:text-[#1F2A2E] text-white flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Repeated Nav Links Panel */}
              <div className="pt-4 border-t border-white/15">
                <span className="text-xs uppercase font-bold text-white/60 tracking-wider block mb-3">
                  {t.contact.quickNav}
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#E3A73B] hover:text-[#1F2A2E] text-xs font-bold text-white transition-colors"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
