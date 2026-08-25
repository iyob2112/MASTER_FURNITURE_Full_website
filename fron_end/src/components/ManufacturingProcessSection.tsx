'use client';

import React from 'react';
import { Hammer, Sparkles, TreePine, ShieldCheck, Cpu, Truck } from 'lucide-react';

export const ManufacturingProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Hardwood & Slab Selection',
      icon: TreePine,
      description: 'Hand-selecting kiln-dried Appalachian walnut and vein-matched Carrara marble slabs inspected for zero structural fissures.'
    },
    {
      number: '02',
      title: '5-Axis Precision CNC Milling',
      icon: Cpu,
      description: 'Precision digital machining to 0.1mm tolerances combined with traditional mortise-and-tenon interlocking joinery.'
    },
    {
      number: '03',
      title: 'Hand-Carving & Italian Dyeing',
      icon: Hammer,
      description: 'Master craftsmen hand-chisel detail accents, apply natural organic oil satin seals, and hand-tuft Italian aniline hides.'
    },
    {
      number: '04',
      title: 'White-Glove VIP Delivery',
      icon: Truck,
      description: 'Double-walled protective packaging for Addis Ababa & nationwide delivery with on-site assembly guaranteed.'
    }
  ];

  return (
    <section id="manufacturing" className="py-20 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-1.5 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-gray-900" />
            <span>Precision Manufacturing Process</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            From Raw Timber to <span className="text-gray-900 underline decoration-gray-400">Executive Masterpiece</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-light">
            Our atelier combines centuries-old artisan joinery with advanced spatial precision.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white p-6 rounded-3xl border border-gray-200 hover:border-gray-400 space-y-4 text-left relative group shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-bold text-gray-300 group-hover:text-gray-900 transition-colors">
                    {step.number}
                  </span>
                  <div className="p-3 rounded-2xl bg-gray-100 text-gray-900 border border-gray-200">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-gray-600 transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs text-gray-500 font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
