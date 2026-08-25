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
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0A0C0F] py-16">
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
              className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/90 via-[#0B0D10]/50 to-transparent" />
          </div>
        ))}
      </div>

      {/* Decorative Gold Glow Gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-amber-300 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>MASTER FURNITURE — ማስተር ፉርኒቸር</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.15]">
              WE PRIORITIZE <br />
              <span className="gold-gradient-text">YOUR COMFORT !</span>
            </h1>

            <p className="text-amber-300/90 text-base sm:text-2xl font-serif tracking-wide">
              ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !
            </p>

            <p className="text-zinc-300 text-sm sm:text-lg max-w-2xl font-light leading-relaxed">
              We design and craft high quality furniture that brings elegance, comfort and style to your home and office. Custom made in Addis Ababa with free delivery.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-4 w-full">
              <button
                onClick={onExploreClick}
                className="gold-gradient-bg text-black font-semibold text-sm sm:text-base px-8 py-4 rounded-full flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-lg shadow-amber-500/20 w-full sm:w-auto"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/251911069599"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-amber-500 text-amber-300 bg-amber-500/10 hover:bg-amber-500 hover:text-black font-semibold text-sm sm:text-base px-7 py-4 rounded-full flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-amber-500/20 hover:scale-105 w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Heritage Stats Row */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10 max-w-xl">
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-amber-400">30+</span>
                <span className="text-xs text-zinc-400">Years Craftsmanship</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-amber-400">15,000+</span>
                <span className="text-xs text-zinc-400">Bespoke Residences</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-amber-400">100%</span>
                <span className="text-xs text-zinc-400">Lifetime Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Product Card Preview */}
          <div className="lg:col-span-5 hidden sm:block">
            <div className="glass-dark p-6 rounded-3xl border border-amber-500/30 shadow-2xl relative group backdrop-blur-xl">
              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden mb-4">
                <img
                  src={heroItems[currentSlide].image}
                  alt={heroItems[currentSlide].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-amber-400 text-[11px] font-bold px-3 py-1 rounded-full border border-amber-500/30">
                  Featured Atelier Piece
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  {heroItems[currentSlide].title}
                </h3>
                <p className="text-xs text-zinc-400 line-clamp-1">
                  {heroItems[currentSlide].subtitle}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div>
                    <span className="text-[10px] text-zinc-400 uppercase tracking-widest block">Starting From</span>
                    <span className="font-serif text-2xl font-bold text-amber-400">
                      ETB {featuredProduct.price.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => onQuickView(featuredProduct)}
                    className="flex items-center gap-2 bg-white/10 hover:bg-amber-500 hover:text-black text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Quick View</span>
                  </button>
                </div>
              </div>

              {/* Slider Dots & Navigation Controls */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  {heroItems.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === currentSlide ? 'w-8 bg-amber-400' : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + heroItems.length) % heroItems.length)}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500/20 hover:text-amber-400 text-zinc-400 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % heroItems.length)}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500/20 hover:text-amber-400 text-zinc-400 flex items-center justify-center transition-colors"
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
