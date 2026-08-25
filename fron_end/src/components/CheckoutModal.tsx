'use client';

import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, CreditCard, Building, Lock, ArrowRight } from 'lucide-react';
import { CartItem } from '@/types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  shippingMethod: string;
  discount: number;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  shippingMethod,
  discount,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({
    fullName: 'Lady Eleanor Vance',
    email: 'eleanor@vanceestates.ch',
    phone: '+41 44 211 0099',
    address: 'Seestrasse 142, Zurich',
    country: 'Switzerland',
    notes: 'Please arrange delivery for the top-floor penthouse via freight elevator.',
    paymentType: 'card',
  });
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = shippingMethod === 'whiteglove' ? (subtotal > 10000 ? 0 : 350) : 150;
  const grandTotal = Math.max(0, subtotal + shippingFee - discount);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `MF-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto glass-dark rounded-3xl border border-amber-500/30 shadow-2xl p-6 sm:p-8 space-y-6 text-left">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-amber-500 hover:text-black text-zinc-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step !== 3 ? (
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Encrypted Concierge Checkout</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-6">
              Finalize Your <span className="gold-gradient-text">Master Furniture Order</span>
            </h2>

            {/* Stepper Header */}
            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
              <div
                className={`flex items-center gap-2 text-xs font-semibold ${
                  step === 1 ? 'text-amber-400' : 'text-zinc-500'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center border border-amber-400 text-amber-300">
                  1
                </span>
                <span>White-Glove Delivery Address</span>
              </div>
              <span className="text-zinc-600">•</span>
              <div
                className={`flex items-center gap-2 text-xs font-semibold ${
                  step === 2 ? 'text-amber-400' : 'text-zinc-500'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center border border-amber-400 text-amber-300">
                  2
                </span>
                <span>Payment & Invoicing</span>
              </div>
            </div>

            {step === 1 ? (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Full Name / Estate Title</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Concierge Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Direct Phone</label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Country / Region</label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Residence Delivery Street Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Special Unpacking & Elevator Instructions</label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="gold-gradient-bg text-black font-semibold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-lg"
                  >
                    <span>Proceed to Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitOrder} className="space-y-6">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-3">Select Preferred Payment Channel</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentType: 'card' })}
                      className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                        formData.paymentType === 'card'
                          ? 'bg-amber-500/20 border-amber-400 text-white font-semibold'
                          : 'bg-zinc-900 border-white/10 text-zinc-400'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-amber-400" />
                      <div>
                        <span className="block text-xs font-bold text-white">Credit Card / Amex Black</span>
                        <span className="text-[10px] text-zinc-400">Instant 256-Bit Encryption</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentType: 'wire' })}
                      className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                        formData.paymentType === 'wire'
                          ? 'bg-amber-500/20 border-amber-400 text-white font-semibold'
                          : 'bg-zinc-900 border-white/10 text-zinc-400'
                      }`}
                    >
                      <Building className="w-5 h-5 text-amber-400" />
                      <div>
                        <span className="block text-xs font-bold text-white">Pro-Forma Bank Invoice</span>
                        <span className="text-[10px] text-zinc-400">Official Corporate Billing</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Order Total Highlight Box */}
                <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-zinc-400 block">Total Investment ({cart.length} Bespoke Items)</span>
                    <span className="text-amber-300 text-[11px] font-medium">Includes White-Glove VIP Delivery</span>
                  </div>
                  <span className="font-serif text-2xl font-bold text-amber-400">${grandTotal.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-zinc-400 hover:text-white"
                  >
                    ← Back to Address
                  </button>

                  <button
                    type="submit"
                    className="gold-gradient-bg text-black font-semibold px-8 py-3.5 rounded-xl text-xs sm:text-sm shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Confirm & Authorize ${grandTotal.toLocaleString()}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Step 3: Success Confirmation */
          <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full gold-gradient-bg mx-auto flex items-center justify-center text-black shadow-2xl shadow-amber-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 rounded-full text-amber-400 text-xs font-bold font-mono">
                Order Reference: {orderId}
              </div>
              <h2 className="font-serif text-3xl font-bold text-white">Your Furniture Specification is Reserved</h2>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto font-light">
                Thank you, {formData.fullName}. Our Senior Atelier Director has received your custom order and will contact your concierge within 2 hours.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl max-w-md mx-auto text-left text-xs space-y-2 text-zinc-300">
              <div className="flex justify-between border-b border-white/10 pb-2 font-semibold text-white">
                <span>Shipping Address</span>
                <span>{formData.address}, {formData.country}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 py-2">
                <span>Delivery Tier</span>
                <span className="text-amber-400 font-bold uppercase">{shippingMethod} VIP Assembly</span>
              </div>
              <div className="flex justify-between pt-1 font-serif text-sm font-bold text-amber-400">
                <span>Authorized Amount</span>
                <span>${grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onOrderComplete();
                onClose();
              }}
              className="gold-gradient-bg text-black font-semibold px-8 py-3.5 rounded-full text-xs sm:text-sm shadow-xl"
            >
              Return to Catalog Showcase
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
