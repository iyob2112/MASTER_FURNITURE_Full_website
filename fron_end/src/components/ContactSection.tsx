'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Clock, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Executive Furniture Procurement',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-1.5 rounded-full text-gray-900 text-xs font-semibold uppercase tracking-widest shadow-sm">
            <Mail className="w-4 h-4 text-gray-900" />
            <span>Contact Us</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Let&apos;s Talk <span className="text-gray-900 underline decoration-gray-400">Furniture</span>
          </h2>
          <p className="text-gray-600 text-xs sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
            Tell us your space and requirements and we will build furniture that fits. Message us on WhatsApp or Telegram for a fast reply.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 text-left">
          {/* Flagship Contact Details & Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-bold text-gray-900">Direct Contact</h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-white text-gray-900 border border-gray-300 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-gray-500 block font-semibold text-xs uppercase tracking-wider">Call Us</strong>
                    <a href="tel:0911069599" className="text-gray-900 font-serif text-lg font-bold hover:underline transition-colors">0911069599</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-white text-gray-900 border border-gray-300 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-gray-500 block font-semibold text-xs uppercase tracking-wider">Email Us</strong>
                    <a href="mailto:info@masterfurniture.com" className="text-gray-900 text-sm font-semibold hover:underline transition-colors">info@masterfurniture.com</a>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <a
                    href="https://wa.me/251911069599"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full border-2 border-gray-900 text-gray-900 bg-white hover:bg-black hover:text-white font-bold py-3.5 px-6 rounded-2xl text-xs flex items-center justify-center gap-3 transition-all shadow-sm active:scale-95"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp — Chat with our team</span>
                  </a>

                  <a
                    href="https://t.me/Masterdesign99"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-black text-white hover:bg-gray-800 font-bold py-3.5 px-6 rounded-2xl text-xs flex items-center justify-center gap-3 transition-all shadow-md active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Telegram — Message us on Telegram</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-2 text-xs text-gray-700">
              <div className="flex items-center gap-2 text-gray-900 font-bold">
                <Clock className="w-4 h-4" />
                <span>Free Space Measurement & Delivery</span>
              </div>
              <p className="text-gray-500">We measure your space, agree the details with you, then build and deliver furniture made to last.</p>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">Send Direct Inquiry</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Director Yonas"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="yonas@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+251 91 100 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Inquiry Partition</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    >
                      <option>1. Reception Desks</option>
                      <option>2. Standard Office Tables</option>
                      <option>3. Standard Office Shelves</option>
                      <option>4. Standard Workstations</option>
                      <option>5. Standard Managerial Tables</option>
                      <option>6. Executive Managerial Tables</option>
                      <option>7. Executive Shelves</option>
                      <option>8. Meeting Tables</option>
                      <option>9. Executive Conference Tables</option>
                      <option>10. Podiums</option>
                      <option>11. Coffee Tables</option>
                      <option>12. Office Chairs</option>
                      <option>13. Office Sofas</option>
                      <option>14. Happy Customer Project Case Studies</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Project Details & Quantity Requirements</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your floorplan, wood finish preference (e.g. Solid Walnut, Marble), and target delivery timeframe..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm shadow-md hover:bg-gray-800 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Dispatch Message to Master Furniture Team</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4 animate-in zoom-in-95">
                <div className="w-16 h-16 rounded-full bg-black text-white mx-auto flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-gray-900">Inquiry Dispatched Successfully</h3>
                <p className="text-xs text-gray-600 max-w-sm mx-auto font-light leading-relaxed">
                  Thank you, {formData.name}. Your inquiry regarding {formData.subject} has been assigned to our team. We will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-black text-white font-bold px-6 py-2.5 rounded-full text-xs hover:bg-gray-800"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
