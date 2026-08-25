'use client';

import React from 'react';
import { Hammer, Sparkles, TreePine, ShieldCheck, Cpu, Truck } from 'lucide-react';

export const ManufacturingProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Hardwood & Slab Selection',
      icon: TreePine,
      description: 'Hand-selecting kiln-dried FSC® Appalachian walnut and vein-matched Carrara marble slabs inspected for zero structural fissures.'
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
      title: 'White-Glove VIP Crate Export',
      icon: Truck,
      description: 'Double-walled protective climate-controlled crating for air & sea freight with inside assembly guaranteed.'
    }
  ];

  return (
    <section id="manufacturing" className="py-24 bg-[#08090C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Precision Manufacturing Process</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            From Raw Log to <span className="gold-gradient-text">Executive Masterpiece</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Our state-of-the-art European atelier combines centuries-old artisan joinery with advanced 5-axis CNC spatial precision.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="glass-card p-6 rounded-3xl border border-white/5 hover:border-amber-500/30 space-y-4 text-left relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-bold text-amber-500/40 group-hover:text-amber-400 transition-colors">
                    {step.number}
                  </span>
                  <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs text-zinc-400 font-light leading-relaxed">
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
