'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight, Eye, ShieldCheck } from 'lucide-react';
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
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-8 sm:py-16">
      {/* Dynamic Background Image Layer with Adaptive Gradient */}
      <div className="absolute inset-0 z-0">
        {heroItems.map((item, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            {/* Soft gradient mask ensuring text readbility on mobile & desktop */}
            <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-white via-white/90 sm:via-white/90 to-white/50 backdrop-blur-[1.5px]" />
          </div>
        ))}
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4 sm:py-12">
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/90 backdrop-blur-md border border-gray-300 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-gray-900 text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-sm">
              <Sparkles className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-gray-900 shrink-0" />
              <span className="truncate">MASTER FURNITURE — ማስተር ፉርኒቸር</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.15]">
              WE PRIORITIZE <br />
              <span className="text-gray-900 underline decoration-gray-400 underline-offset-4 sm:underline-offset-8">
                YOUR COMFORT !
              </span>
            </h1>

            <p className="text-gray-900 text-sm sm:text-2xl font-serif tracking-wide font-bold">
              ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !
            </p>

            <p className="text-gray-700 text-xs sm:text-base max-w-2xl font-normal leading-relaxed">
              We design and craft high quality furniture that brings elegance, comfort and style to your home and office. Custom made in Addis Ababa with free delivery.
            </p>

            {/* Mobile Featured Image Slider Card */}
            <div className="block lg:hidden my-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-gray-300 shadow-xl">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mb-3 border border-gray-200">
                <img
                  src={heroItems[currentSlide].image}
                  alt={heroItems[currentSlide].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 bg-black/90 text-white text-[9px] font-bold px-2.5 py-0.5 rounded-full">
                  Featured Piece
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xs font-bold text-gray-900 line-clamp-1">
                    {heroItems[currentSlide].title}
                  </h3>
                  <span className="font-serif text-sm font-bold text-gray-900">
                    ETB {featuredProduct.price.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => onQuickView(featuredProduct)}
                  className="bg-black text-white hover:bg-gray-800 text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 active:scale-95 shadow-sm"
                >
                  <Eye className="w-3 h-3" />
                  <span>View Specs</span>
                </button>
              </div>
              {/* Slider Dots for Mobile */}
              <div className="flex items-center justify-center gap-1.5 mt-3 pt-2 border-t border-gray-200">
                {heroItems.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === currentSlide ? 'w-6 bg-black' : 'w-1.5 bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Touch-Friendly Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 pt-1 w-full">
              <button
                onClick={onExploreClick}
                className="bg-black text-white font-bold text-xs sm:text-base px-6 py-3.5 sm:px-8 sm:py-4 rounded-full flex items-center justify-center gap-2.5 hover:bg-gray-800 active:scale-95 transition-all shadow-lg w-full sm:w-auto"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/251911069599"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-gray-900 text-gray-900 bg-white/90 backdrop-blur-md hover:bg-black hover:text-white font-bold text-xs sm:text-base px-6 py-3.5 sm:px-7 sm:py-4 rounded-full flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4 text-gray-900" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Heritage Stats Row - Mobile Responsive Grid */}
            <div className="grid grid-cols-3 gap-2 sm:gap-6 pt-4 sm:pt-8 border-t border-gray-300/80 max-w-xl text-center sm:text-left">
              <div>
                <span className="block font-serif text-xl sm:text-3xl font-bold text-gray-900">30+</span>
                <span className="text-[10px] sm:text-xs text-gray-600 font-semibold block leading-tight">Years Craftsmanship</span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-3xl font-bold text-gray-900">15,000+</span>
                <span className="text-[10px] sm:text-xs text-gray-600 font-semibold block leading-tight">Bespoke Offices</span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-3xl font-bold text-gray-900">100%</span>
                <span className="text-[10px] sm:text-xs text-gray-600 font-semibold block leading-tight">Lifetime Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Product Card Preview (Desktop View) */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="bg-white/95 backdrop-blur-md p-6 rounded-3xl border border-gray-300 shadow-2xl relative group">
              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden mb-4 border border-gray-200">
                <img
                  src={heroItems[currentSlide].image}
                  alt={heroItems[currentSlide].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-black/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-gray-700">
                  Featured Atelier Piece
                </div>
              </div>

              <div className="space-y-2 text-left">
                <h3 className="font-serif text-xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors">
                  {heroItems[currentSlide].title}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-1">
                  {heroItems[currentSlide].subtitle}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-bold">Starting From</span>
                    <span className="font-serif text-2xl font-bold text-gray-900">
                      ETB {featuredProduct.price.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => onQuickView(featuredProduct)}
                    className="flex items-center gap-2 bg-black text-white hover:bg-gray-800 text-xs font-semibold px-4 py-2.5 rounded-full transition-all active:scale-95"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Quick View</span>
                  </button>
                </div>
              </div>

              {/* Slider Dots & Navigation Controls */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  {heroItems.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === currentSlide ? 'w-8 bg-black' : 'w-2 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + heroItems.length) % heroItems.length)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-800 flex items-center justify-center transition-colors border border-gray-300"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % heroItems.length)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-800 flex items-center justify-center transition-colors border border-gray-300"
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
