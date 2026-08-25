'use client';

import React, { useState } from 'react';
import { Star, Eye, ArrowRight, Compass } from 'lucide-react';
import { Product, ColorSwatch } from '@/types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
}) => {
  const defaultColor: ColorSwatch = { name: 'Natural Walnut', hex: '#5C4033' };
  const [selectedColor, setSelectedColor] = useState<ColorSwatch>(
    (product.colorSwatches && product.colorSwatches.length > 0)
      ? product.colorSwatches[0]
      : defaultColor
  );

  return (
    <div className="group glass-card bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-gray-400 transition-all duration-300 flex flex-col justify-between text-left shadow-sm hover:shadow-xl">
      <div>
        {/* Product Image Container */}
        <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
            {product.featured && (
              <span className="bg-black text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                Atelier Choice
              </span>
            )}
            <span className="bg-white/90 backdrop-blur-md text-gray-800 text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-gray-200 shadow-sm">
              {product.category}
            </span>
          </div>

          {/* Quick Specs Overlay Trigger */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-[2px]">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="bg-black text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-xl hover:bg-gray-800 transition-all active:scale-95"
            >
              <Eye className="w-3.5 h-3.5 text-white" />
              <span>Inspect Specifications</span>
            </button>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="font-mono text-gray-600 font-semibold text-[11px]">{(product.id || '').toUpperCase()}</span>
            <div className="flex items-center gap-1 text-gray-800">
              <Star className="w-3.5 h-3.5 fill-gray-900 text-gray-900" />
              <span className="font-mono text-xs text-gray-900 font-bold">{product.rating || 4.9}</span>
              <span className="text-[10px] text-gray-500">({product.reviewsCount || 12})</span>
            </div>
          </div>

          <div>
            <h3
              onClick={() => onQuickView(product)}
              className="font-serif text-base sm:text-lg font-bold text-gray-900 group-hover:text-gray-600 transition-colors line-clamp-1 cursor-pointer"
            >
              {product.name}
            </h3>
            <p className="text-xs text-gray-500 font-light line-clamp-1 mt-0.5">{product.subtitle}</p>
          </div>

          {/* Swatches */}
          {product.colorSwatches && product.colorSwatches.length > 0 && (
            <div className="flex items-center gap-1.5 pt-1">
              {product.colorSwatches.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-3.5 h-3.5 rounded-full border transition-all ${selectedColor?.name === color.name
                      ? 'border-black scale-125 ring-2 ring-gray-400'
                      : 'border-gray-300 hover:scale-110'
                    }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              <span className="text-[10px] text-gray-500 font-mono ml-1">{selectedColor?.name}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer — Price & View Specs Button */}
      <div className="p-4 sm:p-5 pt-0 mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-bold text-gray-900 font-mono">
              ETB {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through font-mono">
                ETB {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => onQuickView(product)}
          className="bg-black text-white hover:bg-gray-800 px-3.5 py-2 sm:px-4 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Specs</span>
        </button>
      </div>
    </div>
  );
};
