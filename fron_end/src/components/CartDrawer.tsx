'use client';

import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag, Check, Truck } from 'lucide-react';
import { CartItem } from '@/types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: (shippingMethod: string, discount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [shippingOption, setShippingOption] = useState<'standard' | 'whiteglove'>('whiteglove');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = shippingOption === 'whiteglove' ? (subtotal > 10000 ? 0 : 350) : 150;
  const grandTotal = Math.max(0, subtotal + shippingFee - discount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ATELIER2026' || promoCode.trim().toUpperCase() === 'MASTER') {
      setDiscount(500);
      setPromoApplied(true);
    } else {
      alert('Invalid code. Try "ATELIER2026" for $500 off!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass-dark border-l border-amber-500/30 shadow-2xl flex flex-col justify-between p-6 text-left">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="font-serif text-xl font-bold text-white">Your Atelier Selection</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto py-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 mx-auto flex items-center justify-center text-amber-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Your Bag is Empty</h3>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto font-light">
                  Explore our handcrafted living, dining, and bedroom collections to add bespoke furniture.
                </p>
              </div>
            ) : (
              cart.map((item, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/90 p-4 rounded-2xl border border-white/10 flex gap-4 items-center relative group"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover border border-white/10 shrink-0"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="font-serif text-sm font-bold text-white truncate">{item.product.name}</h4>

                    <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                      <span
                        className="w-3 h-3 rounded-full border border-white/30"
                        style={{ backgroundColor: item.selectedColor.hex }}
                      />
                      <span>{item.selectedColor.name}</span>
                      <span>•</span>
                      <span className="truncate">{item.selectedMaterial}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-serif text-sm font-bold text-amber-400">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>

                      {/* Qty Switcher */}
                      <div className="flex items-center bg-black/60 border border-white/10 rounded-full px-2 py-0.5 text-xs">
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                          className="text-zinc-400 hover:text-white px-1.5 font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 font-bold text-white">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                          className="text-zinc-400 hover:text-white px-1.5 font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => onRemoveItem(index)}
                    className="text-zinc-500 hover:text-red-400 transition-colors p-1"
                    title="Remove Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Order Summary & Checkout */}
          {cart.length > 0 && (
            <div className="border-t border-white/10 pt-4 space-y-4">
              {/* Promo Code Input */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="VIP Code (e.g. ATELIER2026)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-amber-400"
                  />
                </div>
                <button
                  onClick={handleApplyPromo}
                  className="bg-white/10 hover:bg-amber-500 hover:text-black text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all"
                >
                  {promoApplied ? <Check className="w-4 h-4 text-emerald-400" /> : 'Apply'}
                </button>
              </div>

              {/* Shipping Delivery Tier Switcher */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => setShippingOption('standard')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    shippingOption === 'standard'
                      ? 'bg-amber-500/20 border-amber-400 text-white font-semibold'
                      : 'bg-zinc-900 border-white/10 text-zinc-400'
                  }`}
                >
                  <span className="block font-medium">Standard Insured</span>
                  <span className="text-[10px] text-amber-300 font-bold">$150 Shipping</span>
                </button>
                <button
                  onClick={() => setShippingOption('whiteglove')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    shippingOption === 'whiteglove'
                      ? 'bg-amber-500/20 border-amber-400 text-white font-semibold'
                      : 'bg-zinc-900 border-white/10 text-zinc-400'
                  }`}
                >
                  <span className="block font-medium">White-Glove VIP</span>
                  <span className="text-[10px] text-amber-300 font-bold">Unpack & Assembly ($350)</span>
                </button>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-zinc-400 pt-2 border-t border-white/5">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>VIP Concierge Privilege</span>
                    <span>-${discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery & Assembly</span>
                  <span className="text-white">${shippingFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-amber-400 pt-2 border-t border-white/10">
                  <span>Total Investment</span>
                  <span>${grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => onProceedToCheckout(shippingOption, discount)}
                className="w-full gold-gradient-bg text-black font-semibold py-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
