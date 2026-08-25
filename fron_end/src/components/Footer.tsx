'use client';

import React from 'react';
import { ShieldCheck, Compass, Award } from 'lucide-react';

export const Footer: React.FC = () => {

  return (
    <footer className="bg-[#07090C] border-t border-amber-500/20 text-zinc-400 text-xs font-light pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Newsletter & Brand Highlight Banner */}
        {/* <div className="glass-dark p-8 sm:p-12 rounded-3xl border border-amber-500/25 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2 text-left">
            <span className="text-amber-400 font-serif text-sm font-bold tracking-widest uppercase block">
              Atelier Gazette & Private Catalog
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Subscribe to <span className="gold-gradient-text">Private Bespoke Releases</span>
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Receive limited edition drop invitations, rare marble slab arrivals, and 3D architectural lookbooks directly in your inbox.
            </p>
          </div>

          <div className="lg:col-span-5">
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="Enter concierge email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-full pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <button
                type="submit"
                className="gold-gradient-bg text-black font-semibold px-6 py-3 rounded-full text-xs flex items-center gap-1.5 hover:brightness-110 transition-all shrink-0 shadow-lg shadow-amber-500/10"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <>
                    <span>Join</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div> */}

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pt-6 text-left">
          {/* Col 1: Brand Info */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white border border-amber-500/30 overflow-hidden flex items-center justify-center p-0.5 shadow-lg shadow-amber-500/20">
                <img
                  src="/images/mesterimage/logo.PNG"
                  alt="MASTER FURNITURE Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-serif text-lg font-bold tracking-[0.2em] text-white">
                MASTER FURNITURE<span className="text-amber-400">.</span>
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed max-w-sm">
              We design and craft high quality furniture that brings elegance, comfort and style to your home and office.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-amber-400 pt-2 font-mono text-[11px]">
              <span>ADDIS ABABA</span> • <span>0911069599</span> • <a href="mailto:info@masterfurniture.com" className="hover:text-amber-300">info@masterfurniture.com</a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#about-us" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Products</a></li>
              <li><a href="#why-choose-us" className="hover:text-amber-400 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-amber-400 transition-colors">Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-amber-400 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2 text-zinc-300 font-mono text-xs">
              <li><a href="tel:0911069599" className="hover:text-amber-400 transition-colors">0911069599</a></li>
              <li><a href="mailto:info@masterfurniture.com" className="hover:text-amber-400 transition-colors">info@masterfurniture.com</a></li>
              <li><a href="https://wa.me/251911069599" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300">WhatsApp</a></li>
              <li><a href="https://t.me/Masterdesign99" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300">Telegram</a></li>
            </ul>
          </div>

          {/* Col 4: Social Channels */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Social Media</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="https://wa.me/251911069599" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">WhatsApp</a></li>
              <li><a href="https://t.me/Masterdesign99" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Telegram</a></li>
              <li><a href="/admin" className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 pt-1"><span>Admin Portal</span> →</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright & Powered By */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-400">
          <p>© 2026 MASTER FURNITURE. All rights reserved.</p>
          <div className="flex items-center gap-2 text-amber-400/90 font-mono">
            <span>Powered by</span>
            <span className="text-white font-semibold">Rise Creative Technology PLC</span>
            <span className="text-zinc-500">(0953226886)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
