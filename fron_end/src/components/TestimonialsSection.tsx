'use client';

import React from 'react';
import { Star, Quote, Building2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Selamawit Tadesse',
      role: 'Interior Design Director, Bole',
      comment: 'Master Furniture provided custom executive desks for our headquarters in Addis Ababa. The craftsmanship, solid timber finishes, and attention to space measurements were outstanding.',
      rating: 5,
      avatar: '/images/testimonials/selamawit.png',
    },
    {
      name: 'Daniel Bekele',
      role: 'Managing Partner, Commercial Bank Hub Project',
      comment: 'We ordered custom conference tables and reception counters. Delivered right on schedule with free installation. Outstanding durability and professional elegance.',
      rating: 5,
      avatar: '/images/testimonials/daniel.png',
    },
    {
      name: 'Hanna Alemu',
      role: 'Lead Architect, Kazanchis Financial District',
      comment: 'The custom partition desks and ergonomic presidential chairs elevated our entire open-plan office. Their team understands architectural specifications perfectly.',
      rating: 5,
      avatar: '/images/testimonials/hanna.png',
    },
    {
      name: 'Yonas Gebremedhin',
      role: 'CEO, Horizon Real Estate Development',
      comment: 'Master Furniture fit out our entire luxury penthouse suite. From custom leather sofas to marble coffee tables, everything was custom-built to perfection.',
      rating: 5,
      avatar: '/images/testimonials/yonas.png',
    },
    {
      name: 'Meron Worku',
      role: 'Operations Head, International Diplomatic Mission',
      comment: 'Top tier quality furniture in Ethiopia. Extremely comfortable managerial desks, premium joinery, and unparalleled customer service from start to finish.',
      rating: 5,
      avatar: '/images/testimonials/meron.png',
    },
  ];

  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-[#050608] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-white text-xs font-semibold uppercase tracking-widest">
            <Building2 className="w-4 h-4 text-white" />
            <span>Client Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Trusted by Leaders <br />
            <span className="text-white underline decoration-white/30">Across Ethiopia</span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm font-light">
            Read how Master Furniture transforms executive spaces for leading enterprises and residences.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-white/40 flex flex-col justify-between space-y-6 relative group transition-all"
            >
              <Quote className="w-10 h-10 text-white/20 group-hover:text-white/40 transition-colors" />

              <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed font-light italic">
                "{item.comment}"
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border border-white/30"
                  />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-white">{item.name}</h4>
                    <span className="text-xs text-zinc-400 block font-medium">{item.role}</span>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 text-white">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-white text-white" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
