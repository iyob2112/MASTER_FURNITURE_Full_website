'use client';

import React, { useState } from 'react';
import { X, Sparkles, Send, CheckCircle2 } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    projectType: 'Private Residence Penthouse',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl glass-dark rounded-3xl border border-amber-500/30 shadow-2xl p-6 sm:p-8 space-y-6 text-left max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-amber-500 hover:text-black text-zinc-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Bespoke Architectural Millwork</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Request Custom <span className="gold-gradient-text">Dimensions or Fabric Quote</span>
              </h2>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Need custom length sectionals, custom marble slab sourcing, or specific wood staining? Our Senior Furniture Designer will review your project layout.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Baroness Sophia"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">Concierge Email</label>
                <input
                  type="email"
                  required
                  placeholder="sophia@estate.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">Phone / WhatsApp / Telegram</label>
                <input
                  type="tel"
                  required
                  placeholder="+251 911 069599"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">City / Location</label>
                <input
                  type="text"
                  required
                  placeholder="Addis Ababa, Ethiopia"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-300 block mb-1">Project Scope</label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option>Private Residence Penthouse</option>
                <option>Luxury Villa Furnishing</option>
                <option>Boutique Hotel / Executive Suite</option>
                <option>Commercial Yacht / Private Aircraft Interior</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-300 block mb-1">Custom Dimensions or Leather Notes</label>
              <textarea
                rows={3}
                placeholder="Specify dimensions (e.g. 350cm L-shape sectional in Emerald Velvet)..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <button
              type="submit"
              className="w-full gold-gradient-bg text-black font-semibold py-3.5 rounded-xl text-xs sm:text-sm shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Custom Atelier Specification</span>
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full gold-gradient-bg mx-auto flex items-center justify-center text-black shadow-xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">Custom Specification Submitted</h3>
            <p className="text-xs text-zinc-300 max-w-sm mx-auto font-light leading-relaxed">
              Our Senior Furniture Architect is analyzing your custom dimensions and material preferences. A comprehensive 3D proposal and pricing quote will be dispatched within 4 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="gold-gradient-bg text-black font-semibold px-6 py-2.5 rounded-full text-xs"
            >
              Back to Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
