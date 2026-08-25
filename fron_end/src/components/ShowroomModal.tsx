'use client';

import React, { useState } from 'react';
import { X, Building2, CheckCircle2, ShieldCheck, Compass, ArrowRight } from 'lucide-react';

interface ShowroomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShowroomModal: React.FC<ShowroomModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Dubai',
    preferredDate: '',
    projectScope: 'Private Residence',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl glass-dark border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6 text-left max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-amber-500 hover:text-black text-zinc-300 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-amber-400 mx-auto animate-bounce" />
            <h3 className="font-serif text-2xl font-bold text-white">Exhibition Information Request Submitted</h3>
            <p className="text-sm text-zinc-300 max-w-md mx-auto">
              Our Senior Architectural Concierge will transmit full showroom directions and digital portfolio access directly to your email.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>Atelier Showroom & Exhibition Portfolio</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Atelier Showroom & <span className="gold-gradient-text">Private Exhibition</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-light">
                Explore custom solid walnut partitions, marble monoliths, and executive suites across our global flagship galleries in Zurich, Dubai, and New York.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Lord / Lady / Executive Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">Corporate or Private Email</label>
                  <input
                    type="email"
                    required
                    placeholder="client@estate.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">Contact Phone / Telegram</label>
                  <input
                    type="tel"
                    placeholder="+251 911 069599"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">Delivery / Service Area</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Addis Ababa">Addis Ababa (Free Delivery)</option>
                    <option value="Regional Ethiopia">Regional Ethiopia Freight</option>
                    <option value="International Export">International Bespoke Freight</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full gold-gradient-bg text-black font-semibold py-3.5 px-6 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all"
                >
                  <Building2 className="w-4 h-4" />
                  <span>Request Exhibition Access & Digital Brochure</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-400 font-mono pt-2">
                <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Private Concierge Confidentiality</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-amber-400" /> Architectural Assistance Included</span>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
