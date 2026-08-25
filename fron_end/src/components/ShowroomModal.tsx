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
    city: 'Addis Ababa',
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6 text-left max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2.5 rounded-full bg-gray-100 border border-gray-300 text-gray-700 hover:bg-black hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-gray-900 mx-auto animate-bounce" />
            <h3 className="font-serif text-2xl font-bold text-gray-900">Exhibition Information Request Submitted</h3>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              Our Senior Architectural Director will transmit full showroom directions and digital portfolio access directly to your email.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3 py-1 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5 text-gray-900" />
                <span>Atelier Showroom & Portfolio Access</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900">
                Atelier Showroom & <span className="text-gray-900 underline decoration-gray-400">Private Exhibition</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-light">
                Explore custom solid walnut partitions, marble monoliths, and executive suites across our flagship showroom in Addis Ababa.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Director Yonas"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">Corporate or Private Email</label>
                  <input
                    type="email"
                    required
                    placeholder="client@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">Contact Phone / Telegram</label>
                  <input
                    type="tel"
                    placeholder="+251 911 069599"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">Delivery / Service Area</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                  >
                    <option value="Addis Ababa">Addis Ababa (Free Delivery)</option>
                    <option value="Regional Ethiopia">Regional Ethiopia Freight</option>
                    <option value="International Export">International Export</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-gray-800 font-semibold py-3.5 px-6 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
                >
                  <Building2 className="w-4 h-4" />
                  <span>Request Exhibition Access & Digital Brochure</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 text-[10px] text-gray-500 font-mono pt-2">
                <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-gray-900" /> Private Concierge Confidentiality</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-gray-900" /> Architectural Assistance Included</span>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
