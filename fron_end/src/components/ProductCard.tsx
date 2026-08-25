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
    <div className="group glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-white/40 transition-all duration-500 flex flex-col justify-between text-left shadow-xl hover:shadow-2xl hover:shadow-white/10">
      <div>
        {/* Product Image Container */}
        <div className="relative aspect-[4/3] bg-zinc-950 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

          {/* Badges — Pure White & Black */}
          <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
            {product.featured && (
              <span className="bg-white text-black text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md">
                Atelier Choice
              </span>
            )}
            <span className="bg-black/80 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-white/20">
              {product.category}
            </span>
          </div>

          {/* Quick Specs Overlay Trigger */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 backdrop-blur-[2px]">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="bg-white text-black text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl hover:scale-105 transition-transform active:scale-95"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Inspect Specifications</span>
            </button>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="font-mono text-zinc-300 font-semibold text-[11px]">{(product.id || '').toUpperCase()}</span>
            <div className="flex items-center gap-1 text-white">
              <Star className="w-3.5 h-3.5 fill-current text-white" />
              <span className="font-mono text-xs text-white">{product.rating || 4.9}</span>
              <span className="text-[10px] text-zinc-500">({product.reviewsCount || 12})</span>
            </div>
          </div>

          <div>
            <h3
              onClick={() => onQuickView(product)}
              className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-zinc-200 transition-colors line-clamp-1 cursor-pointer"
            >
              {product.name}
            </h3>
            <p className="text-xs text-zinc-400 font-light line-clamp-1 mt-0.5">{product.subtitle}</p>
          </div>

          {/* Swatches */}
          {product.colorSwatches && product.colorSwatches.length > 0 && (
            <div className="flex items-center gap-1.5 pt-1">
              {product.colorSwatches.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-3.5 h-3.5 rounded-full border transition-all ${selectedColor?.name === color.name
                      ? 'border-white scale-125 ring-1 ring-white/60'
                      : 'border-white/20 hover:scale-110'
                    }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              <span className="text-[10px] text-zinc-400 font-mono ml-1">{selectedColor?.name}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer — Price & View Specs Button */}
      <div className="p-4 sm:p-5 pt-0 mt-auto flex items-center justify-between border-t border-white/10 pt-4">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-bold text-white font-mono">
              ETB {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-zinc-500 line-through font-mono">
                ETB {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => onQuickView(product)}
          className="bg-white text-black hover:bg-zinc-200 px-3.5 py-2 sm:px-4 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Specs</span>
        </button>
      </div>
    </div>
  );
};
