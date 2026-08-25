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
    <section id="visualizer" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xl p-8 sm:p-12 space-y-8 text-left relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-200">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3 py-1 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-wider">
              <Rotate3d className="w-3.5 h-3.5 text-gray-900" />
              <span>3D Spatial Configurator Showcase</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">
              Architectural <span className="text-gray-900 underline decoration-gray-400">Partition Visualizer</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-light max-w-xl">
              Preview high-density solid wood joinery, acoustic glass partitions, and executive suites in custom spatial arrangements.
            </p>
          </div>

          <button
            onClick={onOpenQuote}
            className="bg-black text-white hover:bg-gray-800 font-semibold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all shrink-0 active:scale-95"
          >
            <FileText className="w-4 h-4" />
            <span>Request Custom 3D Plan & Quote</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Visual Preview Canvas */}
          <div className="lg:col-span-8 relative aspect-[16/9] bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 shadow-md flex items-center justify-center group">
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-white font-mono bg-black/80 backdrop-blur-md p-3.5 rounded-xl border border-gray-700">
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-white" />
                <span>Configured Style: {selectedStyle.toUpperCase()} | Finish: {woodFinish.toUpperCase()}</span>
              </div>
              <span className="text-gray-300 font-sans font-semibold">100% Solid Millwork</span>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-gray-700 block font-bold">
                1. Architectural Suite Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['presidential', 'minimalist', 'modern'] as const).map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition-all ${selectedStyle === style
                        ? 'bg-black text-white border-black shadow-md'
                        : 'bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-gray-700 block font-bold">
                2. Timber & Millwork Finish
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['walnut', 'oak', 'ebony'] as const).map((finish) => (
                  <button
                    key={finish}
                    onClick={() => setWoodFinish(finish)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition-all ${woodFinish === finish
                        ? 'bg-black text-white border-black shadow-md'
                        : 'bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    {finish}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2 text-xs text-gray-700">
              <div className="flex items-center gap-2 text-gray-900 font-bold">
                <Award className="w-4 h-4" />
                <span>Custom Millwork Engineering</span>
              </div>
              <p className="text-gray-500 text-[11px] leading-relaxed">
                All partitions are prefabricated to sub-millimeter tolerances for effortless luxury interior integration.
              </p>
            </div>

            <button
              onClick={onOpenQuote}
              className="w-full bg-white hover:bg-gray-100 border border-gray-300 text-gray-900 font-medium py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Compass className="w-4 h-4 text-gray-900" />
              <span>Request Architectural Portfolio & Specs</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
