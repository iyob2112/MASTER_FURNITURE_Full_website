'use client';

import React from 'react';
import { Award, ShieldCheck, TreePine, Sparkles } from 'lucide-react';

export const AboutUsSection: React.FC = () => {
  const pillars = [
    {
      title: 'Durable & Strong',
      description: 'High quality materials.',
      icon: ShieldCheck,
    },
    {
      title: 'Expert Craftsmanship',
      description: 'Skilled professional team.',
      icon: Award,
    },
    {
      title: 'Customer Focused',
      description: 'Tailored to your space.',
      icon: Sparkles,
    },
    {
      title: 'Free Delivery',
      description: 'Within Addis Ababa.',
      icon: TreePine,
    },
  ];

  return (
    <section id="about-us" className="py-12 sm:py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Our Story Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3.5 py-1 rounded-full text-gray-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gray-900" />
              <span>About Us</span>
            </div>
            
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              MASTER FURNITURE — <span className="text-gray-600 font-serif">ማስተር ፉርኒቸር</span>
            </h2>

            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed font-medium">
              High quality custom furniture for home and office. Built in Addis Ababa with free delivery.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-200">
              <div>
                <span className="font-serif text-lg font-bold text-gray-900 block">Free Delivery</span>
                <span className="text-xs text-gray-500">Addis Ababa</span>
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-gray-900 block">Custom Built</span>
                <span className="text-xs text-gray-500">Bespoke Fit-outs</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-gray-200 shadow-xl group">
              <img
                src="/images/mesterimage/photo_32_2026-08-25_17-40-51.jpg"
                alt="Master Furniture Atelier"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200 text-xs text-gray-800 shadow-lg">
                <p className="font-serif font-bold text-gray-900 text-xs mb-0.5">WE PRIORITIZE YOUR COMFORT !</p>
                <span className="text-gray-600 text-[11px]">ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !</span>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us & 4 Pillars Grid */}
        <div id="why-choose-us" className="space-y-8 text-left">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-serif text-xl sm:text-3xl font-bold text-gray-900">
              Why Choose <span className="text-gray-900 underline decoration-gray-400">Master Furniture?</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-gray-200 hover:border-gray-400 space-y-3 relative group transition-all hover:shadow-md"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-300 flex items-center justify-center text-gray-900 group-hover:bg-black group-hover:text-white transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <div className="space-y-0.5">
                    <h4 className="font-serif text-base font-bold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
