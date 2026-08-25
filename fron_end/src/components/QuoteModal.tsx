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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white border border-gray-200 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 text-left max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 border border-gray-300 text-gray-700 hover:bg-black hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3.5 py-1 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-gray-900" />
                <span>Bespoke Custom Furniture</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900">
                Request Custom <span className="text-gray-900 underline decoration-gray-400">Dimensions or Quote</span>
              </h2>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Need custom length sectionals, custom marble slab sourcing, or specific wood staining? Our Senior Furniture Designer will review your project layout.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Director Yonas"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Corporate / Private Email</label>
                <input
                  type="email"
                  required
                  placeholder="yonas@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Phone / WhatsApp / Telegram</label>
                <input
                  type="tel"
                  required
                  placeholder="+251 911 069599"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">City / Location</label>
                <input
                  type="text"
                  required
                  placeholder="Addis Ababa, Ethiopia"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Project Scope</label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
              >
                <option>Executive Office Building Fit-out</option>
                <option>Private Residence Penthouse</option>
                <option>Luxury Villa Furnishing</option>
                <option>Boutique Hotel / Executive Suite</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Custom Dimensions or Material Notes</label>
              <textarea
                rows={3}
                placeholder="Specify dimensions, wood finish, or leather color requirements..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white hover:bg-gray-800 font-semibold py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Submit Custom Specification Quote</span>
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-gray-900 mx-auto flex items-center justify-center text-white shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-gray-900">Custom Specification Submitted</h3>
            <p className="text-xs text-gray-600 max-w-sm mx-auto font-light leading-relaxed">
              Our Senior Furniture Architect is analyzing your custom dimensions and material preferences. We will contact you shortly with a formal quote.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="bg-black text-white hover:bg-gray-800 font-semibold px-6 py-2.5 rounded-full text-xs"
            >
              Back to Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
