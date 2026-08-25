'use client';

import React, { useState, useMemo } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { ProductQuickViewModal } from '@/components/ProductQuickViewModal';
import { ShowroomModal } from '@/components/ShowroomModal';
import { QuoteModal } from '@/components/QuoteModal';
import { FeaturedProjectsSection } from '@/components/FeaturedProjectsSection';
import { AboutUsSection } from '@/components/AboutUsSection';
import { ManufacturingProcessSection } from '@/components/ManufacturingProcessSection';
import { CraftsmanshipSection } from '@/components/CraftsmanshipSection';
import { TeamSection } from '@/components/TeamSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { FaqSection } from '@/components/FaqSection';
import { NewsBlogSection } from '@/components/NewsBlogSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

import { PRODUCTS, CATEGORIES } from '@/data/products';
import { Product, Category } from '@/types';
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
    <div className="min-h-screen bg-white text-gray-900 font-sans flex flex-col selection:bg-gray-200 selection:text-gray-900">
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

      {/* Catalog Showcase Section — All Products & 14 Office Partitions */}
      <section id="catalog" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-200">
          <div className="space-y-2 text-left">
            <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3.5 py-1 rounded-full text-gray-700 text-xs font-semibold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 text-gray-900" />
              <span>Full Executive Furniture Catalog • 14 Partitions</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
              All Products & <span className="text-gray-600">Partitions Showcase</span>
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
                className="w-full bg-white border border-gray-300 rounded-full pl-4 pr-9 py-2 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black shadow-sm"
              />
              <Search className="w-3.5 h-3.5 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <SlidersHorizontal className="w-4 h-4 text-gray-600 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full sm:w-auto bg-white border border-gray-300 rounded-full px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-black shadow-sm"
              >
                <option value="featured">Featured Order</option>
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
                ? 'bg-black text-white border-black shadow-md scale-105'
                : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200 hover:text-black'
                }`}
            >
              <span>{cat.name}</span>
              <span className="ml-1.5 text-[10px] opacity-70">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-200 space-y-4">
            <Sparkles className="w-10 h-10 text-gray-500 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-gray-900">No Furniture Pieces Found</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              Contact our team directly to inquire about available furniture items or place a custom order.
            </p>
            <button
              onClick={() => setQuoteOpen(true)}
              className="bg-black text-white font-semibold px-6 py-2.5 rounded-full text-xs hover:bg-gray-800"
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
