'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { Product } from '@/types';

interface HeroProps {
  onQuickView: (product: Product) => void;
  onExploreClick: () => void;
  liveProducts?: Product[];
}

export const Hero: React.FC<HeroProps> = ({ onQuickView, onExploreClick, liveProducts }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroItems = [
    {
      title: 'Reception Desk 08 — Master Furniture',
      subtitle: 'WE PRIORITIZE YOUR COMFORT ! | ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !',
      tag: 'Reception Desk Collection',
      image: '/images/mesterimage/photo_1_2026-08-25_17-40-51.jpg',
      productId: 'mf-rec-01',
    },
    {
      title: 'Reception Desk 09 — Master Furniture',
      subtitle: 'WE PRIORITIZE YOUR COMFORT ! | ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !',
      tag: 'Reception Desk Collection',
      image: '/images/mesterimage/photo_4_2026-08-25_17-40-51.jpg',
      productId: 'mf-rec-02',
    },
    {
      title: 'Executive Managerial Table 38 — Master Furniture',
      subtitle: 'WE PRIORITIZE YOUR COMFORT ! | ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !',
      tag: 'Executive Managerial Suite',
      image: '/images/mesterimage/photo_9_2026-08-25_17-40-51.jpg',
      productId: 'mf-exm-01',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroItems.length]);

  const activeItem = heroItems[currentSlide];
  const itemsList = (liveProducts && liveProducts.length > 0) ? liveProducts : PRODUCTS;
  const featuredProduct = itemsList.find((p) => p.id === activeItem.productId) || itemsList[0];

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#070809] py-12 sm:py-16">
      {/* Background Image Carousel with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        {heroItems.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-105 transition-transform duration-[10000ms]' : 'opacity-0 scale-100 pointer-events-none'
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover object-center filter brightness-[0.4] contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070809] via-[#070809]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070809]/95 via-[#070809]/60 to-transparent" />
          </div>
        ))}
      </div>

      {/* Decorative Glow Gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-white/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 sm:py-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full text-white text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>MASTER FURNITURE — ማስተር ፉርኒቸር</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.15]">
              WE PRIORITIZE <br />
              <span className="text-white underline decoration-white/30 underline-offset-8">YOUR COMFORT !</span>
            </h1>

            <p className="text-zinc-200 text-base sm:text-2xl font-serif tracking-wide">
              ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !
            </p>

            <p className="text-zinc-300 text-xs sm:text-base max-w-2xl font-light leading-relaxed">
              We design and craft high quality furniture that brings elegance, comfort and style to your home and office. Custom made in Addis Ababa with free delivery.
            </p>

            {/* Mobile Touch Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 w-full">
              <button
                onClick={onExploreClick}
                className="bg-white text-black font-bold text-sm sm:text-base px-8 py-4 rounded-full flex items-center justify-center gap-3 hover:bg-zinc-200 active:scale-95 transition-all shadow-xl shadow-white/10 w-full sm:w-auto"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/251911069599"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white bg-white/10 hover:bg-white hover:text-black font-bold text-sm sm:text-base px-7 py-4 rounded-full flex items-center justify-center gap-2.5 transition-all active:scale-95 shadow-xl w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Heritage Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-white/15 max-w-xl">
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-white">30+</span>
                <span className="text-[11px] sm:text-xs text-zinc-400">Years Craftsmanship</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-white">15,000+</span>
                <span className="text-[11px] sm:text-xs text-zinc-400">Bespoke Residences</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-white">100%</span>
                <span className="text-[11px] sm:text-xs text-zinc-400">Lifetime Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Product Card Preview */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="glass-dark p-6 rounded-3xl border border-white/20 shadow-2xl relative group backdrop-blur-xl">
              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden mb-4 border border-white/10">
                <img
                  src={heroItems[currentSlide].image}
                  alt={heroItems[currentSlide].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                  Featured Atelier Piece
                </div>
              </div>

              <div className="space-y-2 text-left">
                <h3 className="font-serif text-xl font-bold text-white group-hover:text-zinc-200 transition-colors">
                  {heroItems[currentSlide].title}
                </h3>
                <p className="text-xs text-zinc-400 line-clamp-1">
                  {heroItems[currentSlide].subtitle}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div>
                    <span className="text-[10px] text-zinc-400 uppercase tracking-widest block">Starting From</span>
                    <span className="font-serif text-2xl font-bold text-white">
                      ETB {featuredProduct.price.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => onQuickView(featuredProduct)}
                    className="flex items-center gap-2 bg-white text-black hover:bg-zinc-200 text-xs font-semibold px-4 py-2.5 rounded-full transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Quick View</span>
                  </button>
                </div>
              </div>

              {/* Slider Dots & Navigation Controls */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  {heroItems.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === currentSlide ? 'w-8 bg-white' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + heroItems.length) % heroItems.length)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors border border-white/20"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % heroItems.length)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors border border-white/20"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
