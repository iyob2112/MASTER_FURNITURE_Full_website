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
    fullName: 'Director Yonas',
    email: 'yonas@company.com',
    phone: '+251 911 069599',
    address: 'Bole Road, Office Building #4',
    country: 'Ethiopia',
    notes: 'Please contact before delivery.',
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white border border-gray-200 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 text-left">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step !== 3 ? (
          <div>
            <div className="flex items-center gap-2 text-gray-900 text-xs font-semibold uppercase tracking-wider mb-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Checkout</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
              Finalize Your <span className="text-gray-900 underline decoration-gray-400">Master Furniture Order</span>
            </h2>

            {/* Stepper Header */}
            <div className="flex items-center gap-4 mb-8 border-b border-gray-200 pb-4">
              <div
                className={`flex items-center gap-2 text-xs font-semibold ${
                  step === 1 ? 'text-gray-900 font-bold' : 'text-gray-400'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs">
                  1
                </span>
                <span>Delivery Address</span>
              </div>
              <span className="text-gray-300">•</span>
              <div
                className={`flex items-center gap-2 text-xs font-semibold ${
                  step === 2 ? 'text-gray-900 font-bold' : 'text-gray-400'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center text-xs">
                  2
                </span>
                <span>Payment & Invoicing</span>
              </div>
            </div>

            {step === 1 ? (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Direct Phone</label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Country / Region</label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Delivery Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Delivery Instructions</label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2 text-xs text-gray-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="bg-black text-white hover:bg-gray-800 font-semibold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-md"
                  >
                    <span>Proceed to Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitOrder} className="space-y-6">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-3">Select Preferred Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentType: 'card' })}
                      className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                        formData.paymentType === 'card'
                          ? 'bg-black text-white border-black font-semibold'
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}
                    >
                      <CreditCard className="w-5 h-5" />
                      <div>
                        <span className="block text-xs font-bold">Credit Card / Mobile Transfer</span>
                        <span className="text-[10px] opacity-70">Direct Payment</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentType: 'wire' })}
                      className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                        formData.paymentType === 'wire'
                          ? 'bg-black text-white border-black font-semibold'
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}
                    >
                      <Building className="w-5 h-5" />
                      <div>
                        <span className="block text-xs font-bold">Pro-Forma Invoice</span>
                        <span className="text-[10px] opacity-70">Bank Transfer / Cash</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Order Total Highlight Box */}
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-gray-500 block">Total ({cart.length} Furniture Items)</span>
                    <span className="text-gray-900 text-[11px] font-bold">Includes Delivery & Installation</span>
                  </div>
                  <span className="font-serif text-2xl font-bold text-gray-900">ETB {grandTotal.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-gray-500 hover:text-gray-900"
                  >
                    ← Back to Address
                  </button>

                  <button
                    type="submit"
                    className="bg-black text-white hover:bg-gray-800 font-semibold px-8 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Confirm Order ETB {grandTotal.toLocaleString()}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Step 3: Success Confirmation */
          <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-gray-900 mx-auto flex items-center justify-center text-white shadow-xl">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3.5 py-1 rounded-full text-gray-900 text-xs font-bold font-mono">
                Order Reference: {orderId}
              </div>
              <h2 className="font-serif text-3xl font-bold text-gray-900">Your Furniture Order is Reserved</h2>
              <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto font-light">
                Thank you, {formData.fullName}. Our Master Furniture Director has received your order and will contact you shortly.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl max-w-md mx-auto text-left text-xs space-y-2 text-gray-700 border border-gray-200">
              <div className="flex justify-between border-b border-gray-200 pb-2 font-semibold text-gray-900">
                <span>Shipping Address</span>
                <span>{formData.address}, {formData.country}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 py-2">
                <span>Delivery Tier</span>
                <span className="text-gray-900 font-bold uppercase">{shippingMethod} Free Delivery</span>
              </div>
              <div className="flex justify-between pt-1 font-serif text-sm font-bold text-gray-900">
                <span>Authorized Amount</span>
                <span>ETB {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onOrderComplete();
                onClose();
              }}
              className="bg-black text-white hover:bg-gray-800 font-semibold px-8 py-3.5 rounded-full text-xs sm:text-sm shadow-md"
            >
              Return to Catalog Showcase
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
