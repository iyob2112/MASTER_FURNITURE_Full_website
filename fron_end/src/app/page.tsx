'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Layers, Box, Rotate3d, Compass, Award, CheckCircle2, FileText, ArrowRight, Search } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { ProductQuickViewModal } from '@/components/ProductQuickViewModal';
import { AboutUsSection } from '@/components/AboutUsSection';
import { FeaturedProjectsSection } from '@/components/FeaturedProjectsSection';
import { ManufacturingProcessSection } from '@/components/ManufacturingProcessSection';
import { CraftsmanshipSection } from '@/components/CraftsmanshipSection';
import { TeamSection } from '@/components/TeamSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { FaqSection } from '@/components/FaqSection';
import { NewsBlogSection } from '@/components/NewsBlogSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ShowroomModal } from '@/components/ShowroomModal';
import { QuoteModal } from '@/components/QuoteModal';

import { PRODUCTS, CATEGORIES } from '@/data/products';
import { Product, Category } from '@/types';

export default function Home() {
  const [liveProducts, setLiveProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [showroomOpen, setShowroomOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

  useEffect(() => {
    fetchLiveProducts();
    const interval = setInterval(() => {
      fetchLiveProducts();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchLiveProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setLiveProducts(data);
        }
      }
    } catch (err) {
      // Passive fallback to static catalog
    }
  };

  const currentProducts = liveProducts.length > 0 ? liveProducts : PRODUCTS;

  // Filter products by selected category and search input
  const filteredProducts = currentProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' ? true : product.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === ''
        ? true
        : product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return (b.rating || 5) - (a.rating || 5);
    return 0;
  });

  const handleExploreClick = () => {
    const catalogElement = document.getElementById('catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-gray-200">
      {/* Navigation Header */}
      <Navbar
        onOpenShowroomModal={() => setShowroomOpen(true)}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Hero Section */}
      <Hero
        onQuickView={(p) => setQuickViewProduct(p)}
        onExploreClick={handleExploreClick}
        liveProducts={currentProducts}
      />

      {/* About Us Company Section */}
      <AboutUsSection />

      {/* Main Furniture Catalog Section */}
      <section id="catalog" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-200">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3.5 py-1 rounded-full text-gray-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Layers className="w-3.5 h-3.5 text-gray-900" />
              <span>14 Executive Furniture Partitions</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
              Furniture Catalog & <span className="text-gray-900 underline decoration-gray-400">Partitions</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-light max-w-xl">
              Explore 14 furniture partitions crafted for corporate headquarters and residences.
            </p>
          </div>

          {/* Search & Sorting Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search furniture items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black shadow-sm"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500 font-mono hidden sm:inline">Sort:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white border border-gray-300 rounded-full px-4 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:border-black shadow-sm"
              >
                <option value="featured">Featured Collection</option>
                <option value="price-low">Price (ETB): Low to High</option>
                <option value="price-high">Price (ETB): High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* 14 Partitions Category Tabs - Touch Friendly Horizontal Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none snap-x touch-pan-x">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold shrink-0 transition-all border snap-start active:scale-95 ${selectedCategory === cat.name
                ? 'bg-black text-white border-black shadow-md font-bold'
                : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200 hover:text-black'
                }`}
            >
              <span>{cat.name}</span>
              <span className="ml-1.5 text-[10px] opacity-70">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Products Grid — Responsive Mobile Layout */}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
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
        onOpenQuote={() => {
          setQuickViewProduct(null);
          setQuoteOpen(true);
        }}
      />

      <ShowroomModal
        isOpen={showroomOpen}
        onClose={() => setShowroomOpen(false)}
      />

      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
