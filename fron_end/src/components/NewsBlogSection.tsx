'use client';

import React from 'react';
import { Newspaper, Clock, ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES } from '@/data/products';

export const NewsBlogSection: React.FC = () => {
  return (
    <section id="news" className="py-20 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-1.5 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-widest">
            <Newspaper className="w-4 h-4 text-gray-900" />
            <span>Atelier Gazette & Insights</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Latest News & <span className="text-gray-900 underline decoration-gray-400">Architectural Trends</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-light">
            Insights on corporate office trends, timber sustainability, and luxury penthouse design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {NEWS_ARTICLES.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-gray-400 group flex flex-col justify-between text-left transition-all shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full border border-gray-200 shadow-sm">
                  {article.category}
                </span>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[11px] text-gray-500 font-mono">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-gray-900 font-bold">By {article.author}</span>
                  <button className="text-gray-900 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
