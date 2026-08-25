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
      alert('Invalid code. Try "ATELIER2026" for discount!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-gray-200 shadow-2xl flex flex-col justify-between p-6 text-left">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-gray-900" />
              <h2 className="font-serif text-xl font-bold text-gray-900">Your Selection</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black hover:text-white bg-gray-100 text-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto py-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-gray-100 mx-auto flex items-center justify-center text-gray-900 border border-gray-200">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-900">Your Bag is Empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto font-light">
                  Explore our furniture catalog to add bespoke furniture.
                </p>
              </div>
            ) : (
              cart.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex gap-4 items-center relative group"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover border border-gray-200 shrink-0"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="font-serif text-sm font-bold text-gray-900 truncate">{item.product.name}</h4>

                    <div className="flex items-center gap-2 text-[11px] text-gray-500">
                      <span
                        className="w-3 h-3 rounded-full border border-gray-300"
                        style={{ backgroundColor: item.selectedColor.hex }}
                      />
                      <span>{item.selectedColor.name}</span>
                      <span>•</span>
                      <span className="truncate">{item.selectedMaterial}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-serif text-sm font-bold text-gray-900">
                        ETB {(item.product.price * item.quantity).toLocaleString()}
                      </span>

                      {/* Qty Switcher */}
                      <div className="flex items-center bg-white border border-gray-300 rounded-full px-2 py-0.5 text-xs shadow-sm">
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                          className="text-gray-600 hover:text-black px-1.5 font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                          className="text-gray-600 hover:text-black px-1.5 font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => onRemoveItem(index)}
                    className="text-gray-400 hover:text-red-600 transition-colors p-1"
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
            <div className="border-t border-gray-200 pt-4 space-y-4">
              {/* Promo Code Input */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="VIP Code (e.g. ATELIER2026)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl pl-9 pr-3 py-2 text-xs text-gray-900 uppercase focus:outline-none focus:border-black"
                  />
                </div>
                <button
                  onClick={handleApplyPromo}
                  className="bg-gray-100 hover:bg-black hover:text-white border border-gray-300 text-gray-900 text-xs font-semibold px-4 py-2 rounded-xl transition-all"
                >
                  {promoApplied ? <Check className="w-4 h-4 text-emerald-600" /> : 'Apply'}
                </button>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-gray-600 pt-2 border-t border-gray-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-bold">ETB {subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount</span>
                    <span>-ETB {discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-serif font-bold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>ETB {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => onProceedToCheckout(shippingOption, discount)}
                className="w-full bg-black text-white hover:bg-gray-800 font-semibold py-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
              >
                <span>Proceed to Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
