'use client';

import React, { useState } from 'react';
import { X, Building2, Eye } from 'lucide-react';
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
    product?.colorSwatches?.[0] || { name: 'Default', hex: '#000000' }
  );
  const [selectedMaterial, setSelectedMaterial] = useState<string>(
    product?.materials?.[0] || 'Solid Walnut'
  );

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col md:flex-row text-left">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-gray-100 border border-gray-300 text-gray-700 hover:text-white hover:bg-black transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column - High Res Product Gallery Image */}
        <div className="md:w-1/2 relative bg-gray-100 p-6 flex items-center justify-center min-h-[280px] md:min-h-full">
          <img
            src={selectedColor?.image || product.image}
            alt={product.name}
            className="w-full h-full object-cover rounded-2xl border border-gray-200 shadow-md"
          />
          <div className="absolute bottom-6 left-6 bg-white/95 border border-gray-300 px-3.5 py-1.5 rounded-full text-[11px] font-mono text-gray-800 backdrop-blur-md flex items-center gap-2 shadow-sm">
            <Building2 className="w-3.5 h-3.5 text-gray-900" />
            <span>Exhibit ID: {(product.id || '').toUpperCase()}</span>
          </div>
        </div>

        {/* Right Column - Product Specification details */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3 py-1 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-wider">
              <span>{product.category}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h3>
            <p className="text-xs text-gray-600 font-medium tracking-wide">
              {product.subtitle}
            </p>
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-xl font-bold text-gray-900 font-mono">
                ETB {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through font-mono">
                  ETB {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-light">
            {product.description}
          </p>

          {/* Color Selector */}
          {product.colorSwatches && product.colorSwatches.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block">
                Finish Shade: <span className="text-gray-900 font-bold">{selectedColor?.name}</span>
              </label>
              <div className="flex items-center gap-3">
                {product.colorSwatches.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all p-0.5 ${selectedColor?.name === color.name
                        ? 'border-black scale-110 shadow-md ring-2 ring-gray-300'
                        : 'border-gray-300 hover:border-gray-500'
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
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block">
                Joinery & Material Grade
              </label>
              <div className="flex flex-wrap gap-2">
                {product.materials.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setSelectedMaterial(mat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${selectedMaterial === mat
                        ? 'bg-black text-white font-bold border-black'
                        : 'bg-gray-100 border-gray-200 text-gray-700 hover:text-black'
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
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 text-xs text-gray-700">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Standard Dimensions:</span>
                <span className="font-mono font-medium text-gray-900">{product.dimensions}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Craftsmanship Warranty:</span>
                <span className="font-medium text-gray-900">10-Year Atelier Guarantee</span>
              </div>
            </div>
          )}

          {/* Direct Order on WhatsApp CTA */}
          <div className="pt-4 border-t border-gray-200">
            <a
              href={`https://wa.me/251911069599?text=${encodeURIComponent(`Hello Master Furniture, I am interested in ${product.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full font-bold py-4 px-6 rounded-2xl text-sm flex items-center justify-center gap-2.5 border-2 border-gray-900 text-gray-900 bg-white hover:bg-black hover:text-white transition-all shadow-md active:scale-95"
            >
              <span>Order on WhatsApp</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};
