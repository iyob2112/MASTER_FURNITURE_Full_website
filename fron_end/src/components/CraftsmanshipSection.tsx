'use client';

import React, { useState } from 'react';
import { Award, Gem, Feather, TreePine } from 'lucide-react';

export const CraftsmanshipSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const materials = [
    {
      title: 'Solid American Walnut',
      icon: TreePine,
      description: 'Harvested from sustainably managed Appalachian forests. Kiln-dried to 6% moisture content to prevent warping or grain movement over decades of use.',
      specs: ['100% Solid Hardwood', 'Natural Satin Finish', 'FSC® Certified Sustainable'],
      image: '/images/mesterimage/photo_33_2026-08-25_17-40-51.jpg'
    },
    {
      title: 'Tuscan Full-Grain Hides',
      icon: Feather,
      description: 'Sourced exclusively from northern Italian tanneries using natural vegetable dyes. Preserves original grain texture, developing a rich patina over time.',
      specs: ['Top 2% Hand-Selected Hides', 'Breathable Aniline Dye', 'Child & Pet Safe Natural Sealer'],
      image: '/images/mesterimage/photo_34_2026-08-25_17-40-51.jpg'
    },
    {
      title: 'Italian Carrara Marble',
      icon: Gem,
      description: 'Quarried from the Apuan Alps of Carrara, Italy. Vein-matched single slabs sealed with zero-VOC treatment resistant to spills.',
      specs: ['Carved 30mm Thick Slab', 'Anti-Stain Nano Sealer', 'Unique Natural Vein Pattern'],
      image: '/images/mesterimage/photo_35_2026-08-25_17-40-51.jpg'
    }
  ];

  return (
    <section id="craftsmanship" className="py-20 sm:py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-200 border border-gray-300 px-4 py-1.5 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-widest">
            <Award className="w-4 h-4 text-gray-900" />
            <span>Uncompromising Atelier Standards</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Handcrafted <span className="text-gray-900 underline decoration-gray-400">Artisan Heritage</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-light">
            Every piece is individually built by master craftsmen with over 30 years of woodworking and leather upholstery excellence.
          </p>
        </div>

        {/* Interactive Material Feature Switcher */}
        <div className="grid lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-10 rounded-3xl border border-gray-200 shadow-xl">
          {/* Material Navigation Tabs */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <h3 className="font-serif text-xl font-bold text-gray-900 mb-6">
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
                        ? 'bg-black text-white border-black shadow-md'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    <div className={`p-3 rounded-xl ${activeTab === index ? 'bg-white text-black' : 'bg-gray-200 text-gray-900'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{item.title}</h4>
                      <p className={`text-xs line-clamp-1 mt-0.5 ${activeTab === index ? 'text-gray-300' : 'text-gray-500'}`}>{item.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Material Preview Showcase */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden border border-gray-200 shadow-md group">
              <img
                src={materials[activeTab].image}
                alt={materials[activeTab].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <h4 className="font-serif text-2xl font-bold text-white">{materials[activeTab].title}</h4>
                <p className="text-xs text-gray-200 font-light leading-relaxed">{materials[activeTab].description}</p>
              </div>
            </div>

            {/* Spec Badges Grid */}
            <div className="grid grid-cols-3 gap-3">
              {materials[activeTab].specs.map((spec, i) => (
                <div key={i} className="bg-gray-100 border border-gray-300 p-3 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-gray-800 block">{spec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
