'use client';

import React from 'react';
import { Newspaper, Clock, ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES } from '@/data/products';

export const NewsBlogSection: React.FC = () => {
  return (
    <section id="news" className="py-24 bg-[#080A0C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Newspaper className="w-4 h-4 text-amber-400" />
            <span>Atelier Gazette & Insights</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Latest News & <span className="gold-gradient-text">Architectural Trends</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Insights on corporate office trends, timber sustainability, and luxury penthouse design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {NEWS_ARTICLES.map((article) => (
            <div
              key={article.id}
              className="glass-card rounded-3xl overflow-hidden border border-white/5 hover:border-amber-500/30 group flex flex-col justify-between text-left transition-all"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-amber-400 text-[10px] font-bold px-3 py-1 rounded-full border border-amber-500/30">
                  {article.category}
                </span>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[11px] text-zinc-500 font-mono">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-amber-400 font-semibold">By {article.author}</span>
                  <button className="text-amber-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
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
