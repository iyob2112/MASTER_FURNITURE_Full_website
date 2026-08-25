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
    <section className="relative min-h-[85vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden py-12 sm:py-16">
      {/* Background Image Carousel Layer */}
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
            {/* Gradient Mask Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/40 backdrop-blur-[2px]" />
          </div>
        ))}
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 sm:py-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-gray-100/90 backdrop-blur-md border border-gray-300 px-3.5 py-1.5 rounded-full text-gray-900 text-xs font-semibold tracking-wider uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-gray-900" />
              <span>MASTER FURNITURE — ማስተር ፉርኒቸር</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.15]">
              WE PRIORITIZE <br />
              <span className="text-gray-900 underline decoration-gray-400 underline-offset-8">YOUR COMFORT !</span>
            </h1>

            <p className="text-gray-800 text-base sm:text-2xl font-serif tracking-wide font-bold">
              ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !
            </p>

            <p className="text-gray-700 text-xs sm:text-base max-w-2xl font-normal leading-relaxed">
              We design and craft high quality furniture that brings elegance, comfort and style to your home and office. Custom made in Addis Ababa with free delivery.
            </p>

            {/* Touch-Friendly Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 w-full">
              <button
                onClick={onExploreClick}
                className="bg-black text-white font-bold text-sm sm:text-base px-8 py-4 rounded-full flex items-center justify-center gap-3 hover:bg-gray-800 active:scale-95 transition-all shadow-lg w-full sm:w-auto"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/251911069599"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-gray-900 text-gray-900 bg-white/90 backdrop-blur-md hover:bg-black hover:text-white font-bold text-sm sm:text-base px-7 py-4 rounded-full flex items-center justify-center gap-2.5 transition-all active:scale-95 shadow-md w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4 text-gray-900" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Heritage Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-gray-300/80 max-w-xl">
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-gray-900">30+</span>
                <span className="text-[11px] sm:text-xs text-gray-600 font-semibold">Years Craftsmanship</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-gray-900">15,000+</span>
                <span className="text-[11px] sm:text-xs text-gray-600 font-semibold">Bespoke Residences</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-gray-900">100%</span>
                <span className="text-[11px] sm:text-xs text-gray-600 font-semibold">Lifetime Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Product Card Preview */}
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
