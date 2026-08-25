'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { FAQS } from '@/data/products';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-01');

  return (
    <section id="faqs" className="py-20 sm:py-24 bg-gray-50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-200 border border-gray-300 px-4 py-1.5 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-widest">
            <HelpCircle className="w-4 h-4 text-gray-900" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Client <span className="text-gray-900 underline decoration-gray-400">Inquiries & Answers</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-light">
            Everything you need to know about bespoke customization, corporate procurement, guarantees, and delivery.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-gray-200 hover:border-gray-400 overflow-hidden transition-all text-left shadow-sm"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block font-bold">
                      {faq.category}
                    </span>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-gray-900">
                      {faq.question}
                    </h3>
                  </div>

                  <div className={`p-2 rounded-full bg-gray-100 text-gray-900 transition-transform ${isOpen ? 'rotate-180 bg-black text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-gray-600 font-light leading-relaxed border-t border-gray-100 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
