'use client';

import React from 'react';
import { ShieldCheck, Compass, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050608] border-t border-white/10 text-zinc-400 text-xs font-light pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-left">
          {/* Col 1: Brand Info */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white border border-white/40 overflow-hidden flex items-center justify-center p-0.5 shadow-lg">
                <img
                  src="/images/mesterimage/logo.PNG"
                  alt="MASTER FURNITURE Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-serif text-lg font-bold tracking-[0.2em] text-white">
                MASTER FURNITURE<span className="text-white">.</span>
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed max-w-sm">
              We design and craft high quality furniture that brings elegance, comfort and style to your home and office.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-white pt-2 font-mono text-[11px]">
              <span>ADDIS ABABA</span> • <span>0911069599</span> • <a href="mailto:info@masterfurniture.com" className="hover:underline">info@masterfurniture.com</a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about-us" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Featured Projects</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2 text-zinc-300 font-mono text-xs">
              <li><a href="tel:0911069599" className="hover:text-white transition-colors">0911069599</a></li>
              <li><a href="mailto:info@masterfurniture.com" className="hover:text-white transition-colors">info@masterfurniture.com</a></li>
              <li><a href="https://wa.me/251911069599" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">WhatsApp</a></li>
              <li><a href="https://t.me/Masterdesign99" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">Telegram</a></li>
            </ul>
          </div>

          {/* Col 4: Social Channels & Admin */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Social Media</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="https://wa.me/251911069599" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a></li>
              <li><a href="https://t.me/Masterdesign99" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Telegram</a></li>
              <li><a href="/admin" className="text-white hover:underline font-semibold flex items-center gap-1 pt-1"><span>Admin Portal</span> →</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-400">
          <p>© 2026 MASTER FURNITURE. All rights reserved.</p>
          <div className="flex items-center gap-2 text-zinc-300 font-mono">
            <span>Powered by</span>
            <span className="text-white font-semibold">Rise Creative Technology PLC</span>
            <span className="text-zinc-500">(0953226886)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
