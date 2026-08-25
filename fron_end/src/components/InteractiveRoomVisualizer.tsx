'use client';

import React, { useState } from 'react';
import { Sparkles, Layers, Box, Rotate3d, Compass, Award, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

interface InteractiveRoomVisualizerProps {
  onOpenQuote: () => void;
}

export const InteractiveRoomVisualizer: React.FC<InteractiveRoomVisualizerProps> = ({ onOpenQuote }) => {
  const [selectedStyle, setSelectedStyle] = useState<'presidential' | 'minimalist' | 'modern'>('presidential');
  const [woodFinish, setWoodFinish] = useState<'walnut' | 'oak' | 'ebony'>('walnut');

  return (
    <section id="visualizer" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="glass-dark border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl p-8 sm:p-12 space-y-8 text-left relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[120px] pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Rotate3d className="w-3.5 h-3.5" />
              <span>3D Spatial Configurator Showcase</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Architectural <span className="gold-gradient-text">Partition Visualizer</span>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xl">
              Preview high-density solid wood joinery, acoustic glass partitions, and executive suites in custom spatial arrangements.
            </p>
          </div>

          <button
            onClick={onOpenQuote}
            className="gold-gradient-bg text-black font-semibold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 hover:brightness-110 transition-all shrink-0"
          >
            <FileText className="w-4 h-4" />
            <span>Request Custom 3D Plan & Quote</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Visual Preview Canvas */}
          <div className="lg:col-span-8 relative aspect-[16/9] bg-zinc-950 rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center group">
            <img
              src={
                woodFinish === 'walnut'
                  ? '/images/mesterimage/photo_39_2026-08-25_17-40-51.jpg'
                  : woodFinish === 'oak'
                    ? '/images/mesterimage/photo_40_2026-08-25_17-40-51.jpg'
                    : '/images/mesterimage/photo_41_2026-08-25_17-40-51.jpg'
              }
              alt="Spatial Configurator Preview"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-amber-300 font-mono bg-zinc-950/80 backdrop-blur-md p-3.5 rounded-xl border border-amber-500/30">
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-amber-400" />
                <span>Configured Style: {selectedStyle.toUpperCase()} | Finish: {woodFinish.toUpperCase()}</span>
              </div>
              <span className="text-emerald-400 font-sans font-semibold">100% Solid Millwork</span>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-amber-400 block font-semibold">
                1. Architectural Suite Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['presidential', 'minimalist', 'modern'] as const).map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition-all ${selectedStyle === style
                        ? 'gold-gradient-bg text-black border-amber-400 shadow-md'
                        : 'bg-zinc-900 border-white/10 text-zinc-400 hover:text-white'
                      }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-amber-400 block font-semibold">
                2. Timber & Millwork Finish
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['walnut', 'oak', 'ebony'] as const).map((finish) => (
                  <button
                    key={finish}
                    onClick={() => setWoodFinish(finish)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition-all ${woodFinish === finish
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-semibold'
                        : 'bg-zinc-900 border-white/10 text-zinc-400 hover:text-white'
                      }`}
                  >
                    {finish}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/5 space-y-2 text-xs text-zinc-300">
              <div className="flex items-center gap-2 text-amber-400 font-semibold">
                <Award className="w-4 h-4" />
                <span>Custom Millwork Engineering</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                All partitions are prefabricated to sub-millimeter tolerances for effortless luxury interior integration.
              </p>
            </div>

            <button
              onClick={onOpenQuote}
              className="w-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-white font-medium py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Request Architectural Portfolio & Specs</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
