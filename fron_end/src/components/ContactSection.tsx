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
    <section id="contact" className="py-24 bg-[#06080B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Mail className="w-4 h-4 text-amber-400" />
            <span>Contact Us</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Let&apos;s Talk <span className="gold-gradient-text">Furniture</span>
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
            Tell us your space and requirements and we will build furniture that fits. Message us on WhatsApp or Telegram for a fast reply.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 text-left">
          {/* Flagship Contact Details & Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-dark p-8 rounded-3xl border border-amber-500/20 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400">Direct Contact</h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold text-xs uppercase tracking-wider text-zinc-400">Call Us</strong>
                    <a href="tel:0911069599" className="text-white font-serif text-lg hover:text-amber-400 transition-colors">0911069599</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold text-xs uppercase tracking-wider text-zinc-400">Email Us</strong>
                    <a href="mailto:info@masterfurniture.com" className="text-zinc-300 text-sm hover:text-amber-400 transition-colors">info@masterfurniture.com</a>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <a
                    href="https://wa.me/251911069599"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full border-2 border-amber-500 text-amber-300 bg-amber-500/10 hover:bg-amber-500 hover:text-black font-semibold py-3.5 px-6 rounded-2xl text-xs flex items-center justify-center gap-3 transition-all shadow-lg shadow-amber-500/20"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp — Chat with our team</span>
                  </a>

                  <a
                    href="https://t.me/Masterdesign99"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-sky-600 hover:bg-sky-500 text-white font-semibold py-3.5 px-6 rounded-2xl text-xs flex items-center justify-center gap-3 transition-all shadow-lg shadow-sky-600/20"
                  >
                    <Send className="w-4 h-4" />
                    <span>Telegram — Message us on Telegram</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-2 text-xs text-zinc-300">
              <div className="flex items-center gap-2 text-amber-400 font-semibold">
                <Clock className="w-4 h-4" />
                <span>Free Space Measurement & Delivery</span>
              </div>
              <p className="text-zinc-400">We measure your space, agree the details with you, then build and deliver furniture made to last.</p>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7 glass-dark p-8 rounded-3xl border border-amber-500/30">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-white mb-2">Send Direct Inquiry</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Director Yonas"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="yonas@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+251 91 100 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Inquiry Partition</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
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
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Project Details & Quantity Requirements</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your floorplan, wood finish preference (e.g. Solid Walnut, Marble), and target delivery timeframe..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full gold-gradient-bg text-black font-semibold py-3.5 rounded-xl text-xs sm:text-sm shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Dispatch Message to Atelier Senior Director</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4 animate-in zoom-in-95">
                <div className="w-16 h-16 rounded-full gold-gradient-bg mx-auto flex items-center justify-center text-black shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">Inquiry Dispatched Successfully</h3>
                <p className="text-xs text-zinc-300 max-w-sm mx-auto font-light leading-relaxed">
                  Thank you, {formData.name}. Your inquiry regarding {formData.subject} has been assigned to our Senior Project Director. We will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="gold-gradient-bg text-black font-semibold px-6 py-2.5 rounded-full text-xs"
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
