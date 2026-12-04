import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Phone, Mail, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { whatsappLink } from '../config/contact';

export default function ContactModal({ isOpen, onClose, t }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: 's1Title',
    preferredDate: '',
    preferredTime: 'slotMorning',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Send the booking request straight to the clinic's WhatsApp
    const m = t.modal;
    const lines = [
      m.msgIntro,
      '',
      `${m.msgName}: ${formData.fullName}`,
      `${m.msgPhone}: ${formData.phone}`,
      formData.email ? `${m.msgEmail}: ${formData.email}` : null,
      `${m.msgService}: ${t.services[formData.service]}`,
      formData.preferredDate ? `${m.msgDate}: ${formData.preferredDate}` : null,
      `${m.msgTime}: ${m[formData.preferredTime]}`,
      formData.notes ? `${m.msgNotes}: ${formData.notes}` : null,
    ].filter((l) => l !== null);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');

    setSubmitted(true);
    
    // Trigger celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-[#F7F4EC] rounded-3xl max-w-lg w-full p-6 sm:p-8 border-4 border-[#E3A73B] shadow-2xl relative overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 end-5 p-2 rounded-full bg-white/80 hover:bg-[#E4633F] hover:text-white transition-colors text-[#1F2A2E]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <div>
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#E3A73B] shadow-sm bg-white p-0.5 shrink-0">
                  <img src="/logo-192.png" width="192" height="192" alt="Dr. Momena Rubab Physiotherapy Clinic logo" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-[#1F2A2E]">
                    {t.modal.title}
                  </h3>
                  <p className="text-xs text-[#3E6B63] font-semibold">
                    {t.modal.clinicSub}
                  </p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F2A2E] uppercase tracking-wider mb-1">
                    {t.modal.fullName}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute start-3 top-3.5 text-[#1F2A2E]/40" />
                    <input
                      type="text"
                      required
                      placeholder={t.modal.namePlaceholder}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white border border-[#1F2A2E]/15 text-sm text-[#1F2A2E] focus:outline-none focus:ring-2 focus:ring-[#3E6B63]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1F2A2E] uppercase tracking-wider mb-1">
                      {t.modal.phone}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute start-3 top-3.5 text-[#1F2A2E]/40" />
                      <input
                        type="tel"
                        required
                        placeholder="03XX XXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white border border-[#1F2A2E]/15 text-sm text-[#1F2A2E] focus:outline-none focus:ring-2 focus:ring-[#3E6B63]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1F2A2E] uppercase tracking-wider mb-1">
                      {t.modal.email}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute start-3 top-3.5 text-[#1F2A2E]/40" />
                      <input
                        type="email"
                        placeholder="you@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white border border-[#1F2A2E]/15 text-sm text-[#1F2A2E] focus:outline-none focus:ring-2 focus:ring-[#3E6B63]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F2A2E] uppercase tracking-wider mb-1">
                    {t.modal.category}
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1F2A2E]/15 text-sm text-[#1F2A2E] focus:outline-none focus:ring-2 focus:ring-[#3E6B63]"
                  >
                    <option value="s1Title">{t.services.s1Title}</option>
                    <option value="s2Title">{t.services.s2Title}</option>
                    <option value="s3Title">{t.services.s3Title}</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1F2A2E] uppercase tracking-wider mb-1">
                      {t.modal.prefDate}
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1F2A2E]/15 text-sm text-[#1F2A2E] focus:outline-none focus:ring-2 focus:ring-[#3E6B63]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1F2A2E] uppercase tracking-wider mb-1">
                      {t.modal.prefSlot}
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1F2A2E]/15 text-sm text-[#1F2A2E] focus:outline-none focus:ring-2 focus:ring-[#3E6B63]"
                    >
                      <option value="slotMorning">{t.modal.slotMorning}</option>
                      <option value="slotAfternoon">{t.modal.slotAfternoon}</option>
                      <option value="slotEvening">{t.modal.slotEvening}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F2A2E] uppercase tracking-wider mb-1">
                    {t.modal.notes}
                  </label>
                  <textarea
                    rows={2}
                    placeholder="..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1F2A2E]/15 text-sm text-[#1F2A2E] focus:outline-none focus:ring-2 focus:ring-[#3E6B63]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#E4633F] text-white font-bold hover:bg-[#1F2A2E] transition-all shadow-md mt-2 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.modal.submitBtn}</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#3E6B63] text-white mx-auto flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-heading text-2xl font-bold text-[#1F2A2E]">
                {t.modal.successTitle}
              </h3>

              <p className="text-sm text-[#1F2A2E]/80 max-w-sm mx-auto">
                {t.modal.successDesc}
              </p>

              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full bg-[#1F2A2E] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#3E6B63] transition-colors"
              >
                {t.modal.closeBtn}
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
