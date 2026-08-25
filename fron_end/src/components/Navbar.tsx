'use client';

import React, { useState, useEffect } from 'react';
import { Search, Menu, X, ChevronDown, Sparkles, Building2, Phone, Award, Mail } from 'lucide-react';
import { CATEGORIES } from '@/data/products';
import { Category } from '@/types';

interface NavbarProps {
  onOpenShowroomModal: () => void;
  onSelectCategory: (category: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenShowroomModal,
  onSelectCategory,
  searchQuery,
  setSearchQuery,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAllProductsClick = (e: React.MouseEvent) => {
    onSelectCategory('All');
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#050709] border-b border-amber-500/20 py-2 px-4 text-[11px] text-amber-300/90 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-sans uppercase tracking-wider font-semibold">
              WE PRIORITIZE YOUR COMFORT ! <span className="text-amber-400 font-normal">| ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-[10px] uppercase tracking-widest text-zinc-400">
            <a href="mailto:info@masterfurniture.com" className="hover:text-amber-400 transition-colors flex items-center gap-1">
              <Mail className="w-3 h-3 text-amber-400" />
              <span>info@masterfurniture.com</span>
            </a>
            <a href="tel:0911069599" className="hover:text-amber-400 transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3 text-amber-400" />
              <span>0911069599</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Luxury Header */}
      <div
        className={`w-full transition-all duration-300 ${scrolled
          ? 'glass-dark border-b border-amber-500/20 py-3 shadow-2xl backdrop-blur-xl'
          : 'bg-[#0B0D10]/95 border-b border-white/5 py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-xl bg-white border border-amber-500/30 overflow-hidden flex items-center justify-center p-0.5 shadow-lg shadow-amber-500/20 group-hover:border-amber-400 transition-colors">
              <img
                src="/images/mesterimage/logo.PNG"
                alt="MASTER FURNITURE Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-left">
              <span className="font-serif text-lg font-bold tracking-[0.25em] text-white block leading-none">
                MASTER<span className="text-amber-400">.</span>
              </span>
              <span className="text-[9px] font-mono tracking-[0.3em] text-zinc-400 uppercase">
                EXECUTIVE FURNITURE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Topics */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wider text-zinc-300">
            <a href="#" className="hover:text-amber-400 transition-colors">
              Home
            </a>

            <a
              href="#catalog"
              onClick={handleAllProductsClick}
              className="hover:text-amber-400 text-amber-300 font-bold transition-colors"
            >
              All Products & Partitions
            </a>

            <a href="#about-us" className="hover:text-amber-400 transition-colors">
              About Us
            </a>

            {/* Products Dropdown (14 Partitions) */}
            <div className="relative group">
              <button
                onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
                className="hover:text-amber-400 transition-colors flex items-center gap-1.5 py-2 text-zinc-300 font-medium"
              >
                <span>Category Partitions</span>
                <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform" />
              </button>

              {/* Mega Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] glass-dark border border-amber-500/30 rounded-2xl shadow-2xl p-6 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 grid grid-cols-2 gap-3 text-left z-50">
                {CATEGORIES.filter((c) => c.name !== 'All').map((cat, idx) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      onSelectCategory(cat.name);
                      setProductsDropdownOpen(false);
                      const el = document.getElementById('catalog');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="p-3 rounded-xl hover:bg-amber-500/10 hover:border-amber-500/30 border border-transparent transition-all group/item flex items-start gap-3"
                  >
                    <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-xs text-white group-hover/item:text-amber-300 transition-colors">
                        {cat.name}
                      </h4>
                      <p className="text-[10px] text-zinc-400 line-clamp-1 font-light">
                        {cat.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <a href="#portfolio" className="hover:text-amber-400 transition-colors">
              Featured Projects
            </a>
            <a href="#manufacturing" className="hover:text-amber-400 transition-colors">
              Manufacturing
            </a>
            <a href="#team" className="hover:text-amber-400 transition-colors">
              Our Team
            </a>
            <a href="#faqs" className="hover:text-amber-400 transition-colors">
              FAQs
            </a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">
              Contact Us
            </a>
          </nav>

          {/* Header Action Controls */}
          <div className="flex items-center gap-4">


            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-zinc-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden glass-dark border-b border-amber-500/30 p-6 space-y-5 animate-in slide-in-from-top text-left max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col space-y-3 text-sm font-semibold text-zinc-300">
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400 py-1">
                Home
              </a>
              <a
                href="#catalog"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleAllProductsClick(e);
                }}
                className="text-amber-300 hover:text-amber-400 py-1"
              >
                All Products & Partitions
              </a>

              {/* Mobile Category Partitions List */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-mono block mb-1">
                  Category Partitions
                </span>
                <div className="grid grid-cols-1 gap-1 pl-2">
                  {CATEGORIES.filter((c) => c.name !== 'All').map((cat, idx) => (
                    <button
                      key={cat.name}
                      onClick={() => {
                        onSelectCategory(cat.name);
                        setMobileMenuOpen(false);
                        const el = document.getElementById('catalog');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-left text-xs text-zinc-400 hover:text-white py-2 flex items-center justify-between border-b border-white/5 active:text-amber-300"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-amber-400">0{idx + 1}</span>
                        <span>{cat.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              <a href="#about-us" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400 py-1 pt-2 border-t border-white/10">
                About Us
              </a>
              <a href="#why-choose-us" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400 py-1">
                Why Choose Us
              </a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400 py-1">
                Featured Projects
              </a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400 py-1">
                Testimonials
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400 py-1">
                Contact Us
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
