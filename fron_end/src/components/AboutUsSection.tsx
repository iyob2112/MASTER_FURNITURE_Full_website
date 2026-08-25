'use client';

import React from 'react';
import { Award, ShieldCheck, TreePine, Sparkles } from 'lucide-react';
import { CERTIFICATIONS } from '@/data/products';

export const AboutUsSection: React.FC = () => {
  const pillars = [
    {
      title: 'Durable & Strong',
      description: 'Built to last with high quality materials.',
      icon: ShieldCheck,
    },
    {
      title: 'Expert Craftsmanship',
      description: 'Skilled professionals deliver the best.',
      icon: Award,
    },
    {
      title: 'Customer Focused',
      description: 'We listen, we care, we deliver.',
      icon: Sparkles,
    },
    {
      title: 'Timely Delivery',
      description: 'On time delivery every time.',
      icon: TreePine,
    },
  ];

  return (
    <section id="about-us" className="py-20 sm:py-24 bg-[#07080A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Our Story Header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-white text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-white" />
              <span>About Us</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              MASTER FURNITURE <br />
              <span className="text-zinc-300">ማስተር ፉርኒቸር</span>
            </h2>
            <p className="text-zinc-200 text-sm sm:text-base leading-relaxed font-normal">
              We design and craft high quality furniture that brings elegance, comfort and style to your home and office.
            </p>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-light">
              From single pieces to complete home and office fit-outs, our workshop combines seasoned craftsmanship with carefully selected materials. We measure your space, agree the details with you, then build and deliver furniture made to last.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-white block">Free Delivery</span>
                <span className="text-xs text-zinc-400">Within Addis Ababa</span>
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-white block">Custom Built</span>
                <span className="text-xs text-zinc-400">Tailored to Your Space</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/20 shadow-2xl group">
              <img
                src="/images/mesterimage/photo_32_2026-08-25_17-40-51.jpg"
                alt="Master Furniture Atelier"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-dark rounded-2xl border border-white/15 text-xs text-zinc-200">
                <p className="font-serif font-bold text-white text-sm mb-1">WE PRIORITIZE YOUR COMFORT !</p>
                <span>ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !</span>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us & 4 Pillars Grid */}
        <div id="why-choose-us" className="space-y-10 text-left">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white">
              Why Choose <span className="text-white underline decoration-white/30">Master Furniture?</span>
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm">
              We design and craft high quality furniture that brings elegance, comfort and style to your home and office.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="glass-card p-6 rounded-3xl border border-white/10 hover:border-white/40 space-y-4 relative group transition-all hover:scale-105"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-white group-hover:text-zinc-200 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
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
