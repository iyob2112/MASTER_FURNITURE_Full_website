'use client';

import React, { useState, useMemo } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { AboutUsSection } from '@/components/AboutUsSection';
import { InteractiveRoomVisualizer } from '@/components/InteractiveRoomVisualizer';
import { ProductCard } from '@/components/ProductCard';
import { ProductQuickViewModal } from '@/components/ProductQuickViewModal';
import { FeaturedProjectsSection } from '@/components/FeaturedProjectsSection';
import { ManufacturingProcessSection } from '@/components/ManufacturingProcessSection';
import { CraftsmanshipSection } from '@/components/CraftsmanshipSection';
import { TeamSection } from '@/components/TeamSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { FaqSection } from '@/components/FaqSection';
import { NewsBlogSection } from '@/components/NewsBlogSection';
import { ContactSection } from '@/components/ContactSection';
import { ShowroomModal } from '@/components/ShowroomModal';
import { QuoteModal } from '@/components/QuoteModal';
import { Footer } from '@/components/Footer';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import { Product, ColorSwatch, Category } from '@/types';
import { Sparkles, SlidersHorizontal, Layers, Search, Building2 } from 'lucide-react';

export default function Home() {
  const [liveProducts, setLiveProducts] = useState<Product[]>(PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [showroomOpen, setShowroomOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

  React.useEffect(() => {
    const fetchLiveProducts = () => {
      fetch(`${API_URL}/products`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setLiveProducts(data);
          }
        })
        .catch(() => {
          // Silently fallback to static products when backend is offline
        });
    };

    fetchLiveProducts();
    // Poll every 5 seconds so live site updates automatically when admin posts items
    const interval = setInterval(fetchLiveProducts, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredProducts = useMemo(() => {
    return liveProducts.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        (product.name && product.name.toLowerCase().includes(q)) ||
        (product.subtitle && product.subtitle.toLowerCase().includes(q)) ||
        (product.category && product.category.toLowerCase().includes(q)) ||
        (product.tags && Array.isArray(product.tags) && product.tags.some((t) => t && t.toLowerCase().includes(q))) ||
        (product.materials && Array.isArray(product.materials) && product.materials.some((m) => m && m.toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedCategory, searchQuery, sortBy, liveProducts]);

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F8F7F4] font-sans flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      {/* Header Navbar */}
      <Navbar
        onOpenShowroomModal={() => setShowroomOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById('catalog');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Hero Section */}
      <Hero
        liveProducts={liveProducts}
        onQuickView={(product) => setQuickViewProduct(product)}
        onExploreClick={() => {
          const el = document.getElementById('catalog');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* About Us & Our Story */}
      <AboutUsSection />

      {/* 3D Visualizer Showcase */}
      {/* <InteractiveRoomVisualizer onOpenQuote={() => setQuoteOpen(true)} /> */}

      {/* Catalog Showcase Section — All Products & 14 Office Partitions */}
      <section id="catalog" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2 text-left">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Full Executive Furniture Catalog • 14 Partitions</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
              All Products & <span className="gold-gradient-text">Partitions Showcase</span>
            </h2>
          </div>

          {/* Sort & Search Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900 border border-white/10 rounded-full pl-4 pr-9 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
              />
              <Search className="w-3.5 h-3.5 text-amber-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <SlidersHorizontal className="w-4 h-4 text-amber-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full sm:w-auto bg-zinc-900 border border-white/10 rounded-full px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="featured">Featured Atelier Order</option>
                <option value="price-low">Price (ETB): Low to High</option>
                <option value="price-high">Price (ETB): High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* 14 Partitions Category Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold shrink-0 transition-all border ${selectedCategory === cat.name
                ? 'gold-gradient-bg text-black border-amber-400 shadow-lg shadow-amber-500/20 scale-105'
                : 'glass-card text-zinc-300 hover:text-amber-400 hover:border-amber-500/30'
                }`}
            >
              <span>{cat.name}</span>
              <span className="ml-1.5 text-[10px] opacity-70">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 glass-dark rounded-3xl border border-white/5 space-y-4">
            <Sparkles className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-white">No Furniture Pieces Found</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Contact our team directly to inquire about available furniture items or place a quote request.
            </p>
            <button
              onClick={() => setQuoteOpen(true)}
              className="gold-gradient-bg text-black font-semibold px-6 py-2.5 rounded-full text-xs"
            >
              Get a Quote
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Featured Projects */}
      <FeaturedProjectsSection />

      {/* Manufacturing Process */}
      <ManufacturingProcessSection />

      {/* Craftsmanship & Material Heritage */}
      <CraftsmanshipSection />

      {/* Meet Our Team */}
      <TeamSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* FAQs */}
      <FaqSection />

      {/* Blog & News */}
      <NewsBlogSection />

      {/* Contact & Request a Quote Form */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onOpenQuote={() => setQuoteOpen(true)}
      />

      <ShowroomModal isOpen={showroomOpen} onClose={() => setShowroomOpen(false)} />
      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
