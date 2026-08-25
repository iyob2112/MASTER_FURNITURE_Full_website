'use client';

import React, { useState } from 'react';
import { X, Building2, FileText, ArrowRight } from 'lucide-react';
import { Product, ColorSwatch } from '@/types';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenQuote: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onOpenQuote,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorSwatch>(
    product?.colorSwatches?.[0] || { name: 'Default', hex: '#FFFFFF' }
  );
  const [selectedMaterial, setSelectedMaterial] = useState<string>(
    product?.materials?.[0] || 'Solid Walnut'
  );

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl glass-dark border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col md:flex-row text-left">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/80 border border-white/20 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column - High Res Product Gallery Image */}
        <div className="md:w-1/2 relative bg-zinc-950 p-6 flex items-center justify-center min-h-[280px] md:min-h-full">
          <img
            src={selectedColor?.image || product.image}
            alt={product.name}
            className="w-full h-full object-cover rounded-2xl border border-white/15 shadow-2xl"
          />
          <div className="absolute bottom-6 left-6 bg-black/90 border border-white/20 px-3.5 py-1.5 rounded-full text-[11px] font-mono text-white backdrop-blur-md flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5 text-white" />
            <span>Exhibit ID: {(product.id || '').toUpperCase()}</span>
          </div>
        </div>

        {/* Right Column - Product Specification details */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white text-xs font-semibold uppercase tracking-wider">
              <span>{product.category}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              {product.name}
            </h3>
            <p className="text-xs text-zinc-300 font-medium tracking-wide">
              {product.subtitle}
            </p>
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-xl font-bold text-white font-mono">
                ETB {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-zinc-500 line-through font-mono">
                  ETB {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
            {product.description}
          </p>

          {/* Color & Wood Finish Selector */}
          {product.colorSwatches && product.colorSwatches.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                Finish & Leather Shade: <span className="text-white font-bold">{selectedColor?.name}</span>
              </label>
              <div className="flex items-center gap-3">
                {product.colorSwatches.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all p-0.5 ${selectedColor?.name === color.name
                        ? 'border-white scale-110 shadow-lg shadow-white/30'
                        : 'border-white/20 hover:border-white/50'
                      }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Material Options */}
          {product.materials && product.materials.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                Joinery & Material Grade
              </label>
              <div className="flex flex-wrap gap-2">
                {product.materials.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setSelectedMaterial(mat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${selectedMaterial === mat
                        ? 'bg-white text-black font-bold border-white'
                        : 'bg-zinc-900/80 border-white/10 text-zinc-400 hover:text-white'
                      }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Specifications Checklist */}
          {product.dimensions && (
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-2 text-xs text-zinc-300">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Standard Dimensions:</span>
                <span className="font-mono font-medium text-white">{product.dimensions}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Craftsmanship Warranty:</span>
                <span className="font-medium text-white">10-Year Atelier Guarantee</span>
              </div>
            </div>
          )}

          {/* Direct Order on WhatsApp CTA */}
          <div className="pt-4 border-t border-white/10">
            <a
              href={`https://wa.me/251911069599?text=${encodeURIComponent(`Hello Master Furniture, I am interested in ${product.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full font-bold py-4 px-6 rounded-2xl text-sm flex items-center justify-center gap-2.5 border-2 border-white text-white bg-white/10 hover:bg-white hover:text-black transition-all shadow-xl hover:scale-[1.02] active:scale-95"
            >
              <span>Order on WhatsApp</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};
