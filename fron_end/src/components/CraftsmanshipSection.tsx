'use client';

import React, { useState } from 'react';
import { Award, Gem, Feather, TreePine } from 'lucide-react';

export const CraftsmanshipSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const materials = [
    {
      title: 'American Solid Walnut',
      icon: TreePine,
      description: 'Harvested from sustainably managed Appalachian forests. Kiln-dried to 6% moisture content to prevent warping, checking, or grain movement over decades of use.',
      specs: ['100% Solid Hardwood', 'Natural Oil Satin Finish', 'FSC® Certified Sustainable'],
      image: '/images/mesterimage/photo_33_2026-08-25_17-40-51.jpg'
    },
    {
      title: 'Tuscan Full-Grain Hides',
      icon: Feather,
      description: 'Sourced exclusively from northern Italian tanneries using natural vegetable dyes. Preserves original grain texture, developing a rich vintage patina over time.',
      specs: ['Top 2% Hand-Selected Hides', 'Breathable Aniline Dye', 'Child & Pet Safe Natural Sealer'],
      image: '/images/mesterimage/photo_34_2026-08-25_17-40-51.jpg'
    },
    {
      title: 'Calacatta Gold Marble',
      icon: Gem,
      description: 'Quarried from the Apuan Alps of Carrara, Italy. Vein-matched single slabs sealed with zero-VOC oleophobic treatment resistant to wine, oil, and citrus acidic spills.',
      specs: ['Carved 30mm Thick Slab', 'Anti-Stain Nano Sealer', 'Unique Natural Vein Pattern'],
      image: '/images/mesterimage/photo_35_2026-08-25_17-40-51.jpg'
    }
  ];

  return (
    <section id="craftsmanship" className="py-24 bg-[#0A0C0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Uncompromising Atelier Standards</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Handcrafted <span className="gold-gradient-text">Artisan Heritage</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Every piece is individual built by master craftsmen with over 30 years of woodworking and leather upholstery excellence.
          </p>
        </div>

        {/* Interactive Material Feature Switcher */}
        <div className="grid lg:grid-cols-12 gap-8 items-center glass-dark p-6 sm:p-10 rounded-3xl border border-amber-500/20 shadow-2xl">
          {/* Material Navigation Tabs */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-xl font-bold text-amber-400 mb-6">
              Our Materials of Choice
            </h3>

            <div className="space-y-3">
              {materials.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={`w-full p-4 rounded-2xl text-left border transition-all flex items-start gap-4 ${
                      activeTab === index
                        ? 'bg-amber-500/15 border-amber-400 text-white shadow-lg shadow-amber-500/10'
                        : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:border-white/20'
                    }`}
                  >
                    <div className={`p-3 rounded-xl ${activeTab === index ? 'bg-amber-400 text-black' : 'bg-white/5 text-amber-400'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white">{item.title}</h4>
                      <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">{item.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Material Preview Showcase */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl group">
              <img
                src={materials[activeTab].image}
                alt={materials[activeTab].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <h4 className="font-serif text-2xl font-bold text-amber-300">{materials[activeTab].title}</h4>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">{materials[activeTab].description}</p>
              </div>
            </div>

            {/* Spec Badges Grid */}
            <div className="grid grid-cols-3 gap-3">
              {materials[activeTab].specs.map((spec, i) => (
                <div key={i} className="bg-zinc-900/90 border border-white/10 p-3 rounded-xl text-center">
                  <span className="text-[11px] font-semibold text-amber-300 block">{spec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
