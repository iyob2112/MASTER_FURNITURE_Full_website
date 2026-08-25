'use client';

import React, { useState, useEffect } from 'react';
import { Search, Menu, X, ChevronDown, Sparkles, Building2, Phone, Award, Mail, Send, MessageSquare } from 'lucide-react';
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
      <div className="bg-gray-900 border-b border-gray-800 py-2 px-3 sm:px-4 text-[11px] text-gray-200 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 truncate">
            <span className="w-2 h-2 rounded-full bg-white shrink-0 animate-pulse" />
            <span className="font-sans uppercase tracking-wider font-semibold truncate text-[10px] sm:text-[11px]">
              WE PRIORITIZE YOUR COMFORT ! <span className="text-gray-400 font-normal hidden sm:inline">| ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-gray-300 font-mono shrink-0">
            <a href="tel:0911069599" className="hover:text-white transition-colors flex items-center gap-1 font-bold">
              <Phone className="w-3 h-3 text-white" />
              <span>0911069599</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div
        className={`w-full transition-all duration-300 ${scrolled
          ? 'bg-white/95 border-b border-gray-200 py-2.5 sm:py-3 shadow-md backdrop-blur-xl'
          : 'bg-white border-b border-gray-200 py-3 sm:py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-xl bg-white border border-gray-300 overflow-hidden flex items-center justify-center p-0.5 shadow-sm group-hover:border-black transition-colors">
              <img
                src="/images/mesterimage/logo.PNG"
                alt="MASTER FURNITURE Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-left">
              <span className="font-serif text-base sm:text-xl font-bold tracking-[0.18em] text-gray-900 block leading-none">
                MASTER<span className="text-black font-mono">.</span>
              </span>
              <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.2em] text-gray-500 uppercase font-bold block mt-0.5">
                EXECUTIVE FURNITURE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wider text-gray-700">
            <a href="#" className="hover:text-black transition-colors">
              Home
            </a>

            <a
              href="#catalog"
              onClick={handleAllProductsClick}
              className="hover:text-black text-gray-900 font-bold transition-colors"
            >
              All Products & Partitions
            </a>

            <a href="#about-us" className="hover:text-black transition-colors">
              About Us
            </a>

            {/* Products Dropdown (14 Partitions) */}
            <div className="relative group">
              <button
                onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
                className="hover:text-black transition-colors flex items-center gap-1.5 py-2 text-gray-700 font-medium"
              >
                <span>Category Partitions</span>
                <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform" />
              </button>

              {/* Mega Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] bg-white border border-gray-200 rounded-2xl shadow-xl p-6 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 grid grid-cols-2 gap-3 text-left z-50">
                {CATEGORIES.filter((c) => c.name !== 'All').map((cat, idx) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      onSelectCategory(cat.name);
                      setProductsDropdownOpen(false);
                      const el = document.getElementById('catalog');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="p-3 rounded-xl hover:bg-gray-100 hover:border-gray-300 border border-transparent transition-all group/item flex items-start gap-3"
                  >
                    <span className="font-mono text-[10px] text-white font-bold bg-black px-2 py-0.5 rounded-full">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-xs text-gray-900 group-hover/item:text-black transition-colors">
                        {cat.name}
                      </h4>
                      <p className="text-[10px] text-gray-500 line-clamp-1 font-light">
                        {cat.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <a href="#portfolio" className="hover:text-black transition-colors">
              Featured Projects
            </a>
            <a href="#manufacturing" className="hover:text-black transition-colors">
              Manufacturing
            </a>
            <a href="#team" className="hover:text-black transition-colors">
              Our Team
            </a>
            <a href="#faqs" className="hover:text-black transition-colors">
              FAQs
            </a>
            <a href="#contact" className="hover:text-black transition-colors">
              Contact Us
            </a>
          </nav>

          {/* Header Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="https://wa.me/251911069599"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white hover:bg-gray-800 text-[11px] font-bold px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            {/* Mobile Menu Toggle button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-gray-100 border border-gray-300 text-gray-800 hover:bg-black hover:text-white transition-all active:scale-95"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 p-5 space-y-4 animate-in slide-in-from-top text-left max-h-[80vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <span className="font-serif text-sm font-bold text-gray-900">Navigation Menu</span>
              <span className="text-[10px] font-mono text-gray-500 font-bold">14 CATEGORIES</span>
            </div>

            <nav className="flex flex-col space-y-2.5 text-xs font-semibold text-gray-800">
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-black py-1.5 font-bold text-sm">
                Home
              </a>
              <a
                href="#catalog"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleAllProductsClick(e);
                }}
                className="text-black font-bold py-1.5 text-sm"
              >
                All Products & Partitions
              </a>

              {/* Mobile Category Partitions List */}
              <div className="pt-2 border-t border-gray-200 space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-gray-500 font-mono font-bold block mb-1">
                  14 Category Partitions
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {CATEGORIES.filter((c) => c.name !== 'All').map((cat, idx) => (
                    <button
                      key={cat.name}
                      onClick={() => {
                        onSelectCategory(cat.name);
                        setMobileMenuOpen(false);
                        const el = document.getElementById('catalog');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-left text-xs text-gray-800 hover:text-black py-2 px-3 rounded-xl bg-gray-50 border border-gray-200 active:bg-black active:text-white flex items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold bg-black text-white px-1.5 py-0.5 rounded">
                          {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                        <span className="font-medium">{cat.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-gray-500 font-bold">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              <a href="#about-us" onClick={() => setMobileMenuOpen(false)} className="hover:text-black py-2 pt-3 border-t border-gray-200 text-sm font-bold">
                About Us
              </a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="hover:text-black py-2 text-sm font-bold">
                Featured Projects
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-black py-2 text-sm font-bold">
                Contact Us
              </a>

              <div className="pt-3 border-t border-gray-200 flex flex-col gap-2">
                <a
                  href="https://t.me/Masterdesign99"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-black text-white py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram Channel</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
