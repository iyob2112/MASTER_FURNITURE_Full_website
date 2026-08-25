'use client';

import React from 'react';
import { Star, Quote, Building2 } from 'lucide-react';

export interface TestimonialItem {
  id: string;
  client: string;
  role: string;
  project: string;
  image: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-01',
    client: 'Selamawit Bekele',
    role: 'Homeowner',
    project: 'Bole, Addis Ababa',
    image: '/images/testimonials/selamawit.png',
    quote: 'We ordered a full living room set and the finishing is better than what we saw in the showroom. The team measured our space first and everything fit perfectly.',
    rating: 5,
  },
  {
    id: 't-02',
    client: 'Daniel Tesfaye',
    role: 'Office Manager',
    project: 'Kirkos, Addis Ababa',
    image: '/images/testimonials/daniel.png',
    quote: 'Master Furniture delivered fifteen desks and chairs for our new office in under two weeks. Strong build, clean delivery, and they installed everything themselves.',
    rating: 5,
  },
  {
    id: 't-03',
    client: 'Hanna Girma',
    role: 'Interior Designer',
    project: 'Addis Ababa Design Studio',
    image: '/images/testimonials/hanna.png',
    quote: 'I work with many workshops in Addis and this is one of the few that respects the drawing. The joinery and upholstery quality is consistently good.',
    rating: 5,
  },
  {
    id: 't-04',
    client: 'Yonas Alemu',
    role: 'Guest House Owner',
    project: 'CMC, Addis Ababa',
    image: '/images/testimonials/yonas.png',
    quote: 'We furnished eight rooms with their beds and wardrobes. Two years later they still look new, and repairs were never needed.',
    rating: 5,
  },
  {
    id: 't-05',
    client: 'Meron Assefa',
    role: 'Homeowner',
    project: 'Ayat, Addis Ababa',
    image: '/images/testimonials/meron.png',
    quote: 'They custom built a dining table for a narrow space and it turned out beautiful. Communication on WhatsApp was fast and clear the whole time.',
    rating: 5,
  }
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0B0D10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Building2 className="w-4 h-4 text-amber-400" />
            <span>Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            What Our <span className="gold-gradient-text">Customers Say</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Real feedback from homeowners, office managers, interior designers, and hospitality owners across Addis Ababa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item: TestimonialItem) => (
            <div
              key={item.id}
              className="glass-card p-8 rounded-3xl border border-white/5 hover:border-amber-500/30 flex flex-col justify-between space-y-6 relative group"
            >
              <Quote className="w-10 h-10 text-amber-500/20 group-hover:text-amber-500/40 transition-colors" />

              <p className="text-zinc-300 text-sm sm:text-base font-serif italic leading-relaxed">
                &quot;{item.quote}&quot;
              </p>

              <div className="pt-6 border-t border-white/5 space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.client}
                    className="w-11 h-11 rounded-full object-cover border border-amber-500/30"
                  />
                  <div>
                    <h4 className="font-semibold text-white text-sm">{item.client}</h4>
                    <span className="text-xs text-amber-400 block font-medium">{item.role}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">{item.project}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
