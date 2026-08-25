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
    product?.colorSwatches?.[0] || { name: 'Default', hex: '#D4AF37' }
  );
  const [selectedMaterial, setSelectedMaterial] = useState<string>(
    product?.materials?.[0] || 'Solid Walnut'
  );

  if (!product) return null;

  const handleInquire = () => {
    onClose();
    onOpenQuote();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl glass-dark border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col md:flex-row text-left">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-zinc-900/80 border border-white/10 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column - High Res Product Gallery Image */}
        <div className="md:w-1/2 relative bg-zinc-950 p-6 flex items-center justify-center min-h-[300px] md:min-h-full">
          <img
            src={selectedColor?.image || product.image}
            alt={product.name}
            className="w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl"
          />
          <div className="absolute bottom-6 left-6 bg-zinc-950/90 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-[11px] font-mono text-amber-300 backdrop-blur-md flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Exhibit ID: {product.id.toUpperCase()}</span>
          </div>
        </div>

        {/* Right Column - Product Specification & Campaign Profile details */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <span>{product.category}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              {product.name}
            </h3>
            <p className="text-xs text-amber-400 font-medium tracking-wide">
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
                Finish & Leather Shade: <span className="text-amber-400">{selectedColor.name}</span>
              </label>
              <div className="flex items-center gap-3">
                {product.colorSwatches.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all p-0.5 ${selectedColor.name === color.name
                        ? 'border-amber-400 scale-110 shadow-lg shadow-amber-500/30'
                        : 'border-white/20 hover:border-amber-500/50'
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
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-semibold'
                        : 'bg-zinc-900/60 border-white/10 text-zinc-400 hover:text-white'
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
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/5 space-y-2 text-xs text-zinc-300">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Standard Dimensions:</span>
                <span className="font-mono font-medium text-amber-300">{product.dimensions}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Craftsmanship Warranty:</span>
                <span className="font-medium text-emerald-400">10-Year Atelier Guarantee</span>
              </div>
            </div>
          )}

          {/* Direct Order on WhatsApp CTA */}
          <div className="pt-4 border-t border-white/10">
            <a
              href={`https://wa.me/251911069599?text=${encodeURIComponent(`Hello Master Furniture, I am interested in ${product.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full font-semibold py-4 px-6 rounded-2xl text-sm flex items-center justify-center gap-2.5 border-2 border-amber-500 text-amber-300 bg-amber-500/10 hover:bg-amber-500 hover:text-black transition-all shadow-xl shadow-amber-500/20 hover:scale-[1.02]"
            >
              <span>Order on WhatsApp</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};
