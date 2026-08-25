'use client';

import React, { useState, useEffect } from 'react';
import {
  Package,
  Plus,
  Edit2,
  Trash2,
  Save,
  LogOut,
  Upload,
  Search,
  CheckCircle2,
  AlertCircle,
  Settings,
  Lock,
  ArrowLeft,
  Layers,
  FileText,
} from 'lucide-react';
import { Product } from '@/types';
import { CATEGORIES } from '@/data/products';

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'products' | 'settings'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [productSearch, setProductSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Dynamic Settings Form for ALL Sections
  const [settingsForm, setSettingsForm] = useState({
    sloganEn: 'WE PRIORITIZE YOUR COMFORT !',
    sloganAm: 'ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !',
    phone: '0911069599',
    email: 'info@masterfurniture.com',
    telegram: '@masterfurniture',
    aboutStory: 'High quality custom furniture for home and office. Built in Addis Ababa with free delivery.',
    
    // Dynamic Section Titles
    heroTitle: 'WE PRIORITIZE YOUR COMFORT !',
    heroSubtitle: 'ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !',
    whyChooseTitle: 'Why Choose Master Furniture?',
    whyChooseSubtitle: 'Durable, expert craftsmanship, customer focused, and free delivery.',
    catalogTitle: 'Furniture Catalog & Partitions',
    catalogSubtitle: 'Explore custom office & home furniture partitions.',
    portfolioTitle: 'Featured Portfolio & Client Projects',
    processTitle: 'From Raw Timber to Executive Masterpiece',
    leadershipTitle: 'Meet Our Atelier Leadership',
    trustTitle: 'Trusted by Leaders Across Ethiopia',
    faqTitle: 'Client Inquiries & Answers',
    newsTitle: 'Latest News & Architectural Trends',
    contactTitle: "Let's Talk Furniture",
  });

  // Product form
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    subtitle: '',
    category: 'Standard Office Tables',
    price: 0,
    originalPrice: undefined,
    image: '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
    description: '',
    dimensions: 'Standard Dimensions',
    featured: false,
    inStock: true,
  });

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

  useEffect(() => {
    const savedToken = localStorage.getItem('admin_token');
    if (savedToken) {
      setToken(savedToken);
      fetchProducts();
      fetchSettings();
    }
  }, []);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);

    try {
      const res = await fetch(`${API_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });

      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('admin_token', data.token);
        setToken(data.token);
        fetchProducts();
        fetchSettings();
        showToast('Successfully authenticated as Master Furniture Admin');
      } else {
        setLoginError(data.error || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setLoginError('Cannot connect to backend server. Make sure node server.js is running.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setToken(null);
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setProducts(data);
      }
    } catch (err) {
      showToast('Error loading live product list', 'error');
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch(`${API_URL}/settings`);
      const data = await res.json();
      if (data && data.sloganEn) {
        setSettingsForm((prev) => ({ ...prev, ...data }));
      }
    } catch (err) {
      // Ignore fallback
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.url) {
        setProductForm((prev) => ({ ...prev, image: data.url }));
        showToast('Image uploaded successfully!');
      } else {
        showToast(data.error || 'Failed to upload image', 'error');
      }
    } catch (err) {
      showToast('Upload error occurred', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    const method = isNewProduct ? 'POST' : 'PUT';
    const endpoint = isNewProduct ? `${API_URL}/products` : `${API_URL}/products/${editingProduct?.id}`;

    try {
      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...productForm, price: productForm.price || 0 }),
      });

      const data = await res.json();
      if (res.ok) {
        showToast(isNewProduct ? 'Product published to live site!' : 'Product updated successfully!');
        setEditingProduct(null);
        fetchProducts();
      } else {
        showToast(data.error || 'Failed to save product', 'error');
      }
    } catch (err) {
      showToast('Error communicating with database', 'error');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this furniture item from live site?')) return;

    try {
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        showToast('Product deleted from database');
        fetchProducts();
      } else {
        showToast('Failed to delete product', 'error');
      }
    } catch (err) {
      showToast('Error deleting product', 'error');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settingsForm),
      });

      if (res.ok) {
        showToast('Website slogans and section titles updated live!');
      } else {
        showToast('Failed to update settings', 'error');
      }
    } catch (err) {
      showToast('Error saving settings', 'error');
    }
  };

  const filteredAdminProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  // --- LOGIN SCREEN ---
  if (!token) {
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-xl text-left">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-white border border-gray-300 p-1.5 mx-auto shadow-md flex items-center justify-center">
              <img src="/images/mesterimage/logo.PNG" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-gray-900">MASTER FURNITURE</h1>
              <p className="text-[10px] sm:text-xs text-gray-500 font-mono tracking-widest uppercase font-bold">Admin Management Console</p>
            </div>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5 uppercase tracking-wider">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                placeholder="admin"
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-black"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-black text-white hover:bg-gray-800 font-semibold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
            >
              <Lock className="w-4 h-4" />
              <span>{loginLoading ? 'Authenticating...' : 'Sign In to Admin Dashboard'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-gray-100 text-center text-[11px] text-gray-400 font-mono">
            <span>Default Admin: admin / masterfurniture2026</span>
          </div>
        </div>
      </div>
    );
  }

  // --- ADMIN DASHBOARD INTERFACE ---
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans">
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 left-4 sm:left-auto z-50 px-5 py-3 rounded-2xl shadow-xl border text-xs font-medium flex items-center gap-2.5 animate-in slide-in-from-top duration-300 ${notification.type === 'success' ? 'bg-emerald-900 text-white border-emerald-700' : 'bg-red-900 text-white border-red-700'}`}>
          {notification.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" /> : <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Top Admin Header Bar */}
      <header className="bg-white border-b border-gray-200 py-3.5 px-4 sm:px-6 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white border border-gray-300 p-1 flex items-center justify-center shadow-sm shrink-0">
              <img src="/images/mesterimage/logo.PNG" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div className="text-left">
              <h1 className="font-serif text-base sm:text-lg font-bold text-gray-900 tracking-wider">MASTER FURNITURE</h1>
              <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase font-bold block">Admin Portal</span>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2.5 sm:gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-gray-100">
            <a
              href="/"
              target="_blank"
              className="text-xs font-semibold text-gray-700 hover:text-black flex items-center gap-1.5 bg-gray-100 border border-gray-300 px-3 py-2 rounded-xl transition-all flex-1 sm:flex-none justify-center"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public Live Site</span>
            </a>

            <button
              onClick={handleLogout}
              className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1.5 bg-red-50 border border-red-200 px-3 py-2 rounded-xl transition-all flex-1 sm:flex-none justify-center"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 space-y-6 sm:space-y-8 text-left">
        {/* Admin Navigation Tabs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-gray-200 pb-4">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all border shrink-0 ${activeTab === 'products' ? 'bg-black text-white border-black shadow-md' : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'}`}
            >
              <Package className="w-4 h-4" />
              <span>Products & Partitions</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all border shrink-0 ${activeTab === 'settings' ? 'bg-black text-white border-black shadow-md' : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'}`}
            >
              <FileText className="w-4 h-4" />
              <span>Website Content & Headings</span>
            </button>
          </div>

          {activeTab === 'products' && (
            <button
              onClick={() => {
                setIsNewProduct(true);
                setProductForm({
                  name: '',
                  subtitle: '',
                  category: 'Standard Office Tables',
                  price: 0,
                  originalPrice: undefined,
                  image: '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
                  description: '',
                  dimensions: 'Standard Dimensions',
                  featured: false,
                  inStock: true,
                });
                setEditingProduct({} as Product);
              }}
              className="bg-black text-white font-semibold px-4 py-2.5 sm:px-5 rounded-full text-xs flex items-center justify-center gap-2 hover:bg-gray-800 shadow-md transition-all active:scale-95 w-full sm:w-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Item</span>
            </button>
          )}
        </div>

        {/* PRODUCTS MANAGEMENT TAB */}
        {activeTab === 'products' && (
          <div className="space-y-4 sm:space-y-6">
            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search products by title or partition category..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-full pl-10 pr-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black shadow-sm"
                />
                <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
              <span className="text-xs text-gray-500 font-mono font-bold text-right sm:text-left">Total Items: {filteredAdminProducts.length}</span>
            </div>

            {/* Desktop View Table */}
            <div className="hidden md:block bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-100 text-gray-800 uppercase tracking-wider font-mono text-[11px] border-b border-gray-200">
                    <tr>
                      <th className="py-4 px-6">Product</th>
                      <th className="py-4 px-6">Category Partition</th>
                      <th className="py-4 px-6">Specification</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700">
                    {filteredAdminProducts.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-gray-500">
                          No products found. Click "Add New Item" to create one.
                        </td>
                      </tr>
                    ) : (
                      filteredAdminProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                          <td className="py-4 px-6 flex items-center gap-3">
                            <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded-xl border border-gray-200 shadow-sm" />
                            <div>
                              <span className="font-semibold text-gray-900 text-sm block">{p.name}</span>
                              <span className="text-[11px] text-gray-400 font-mono">{p.id}</span>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="bg-gray-100 border border-gray-300 text-gray-800 px-3 py-1 rounded-full text-[11px] font-mono font-bold">
                              {p.category}
                            </span>
                          </td>
                          <td className="py-4 px-6 font-mono text-gray-600 text-xs">
                            {p.dimensions || 'Standard Specs'}
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${p.inStock ? 'bg-emerald-100 border border-emerald-300 text-emerald-800' : 'bg-red-100 border border-red-300 text-red-800'}`}>
                              {p.inStock ? 'Active' : 'Out of Stock'}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right space-x-2">
                            <button
                              onClick={() => {
                                setIsNewProduct(false);
                                setEditingProduct(p);
                                setProductForm(p);
                              }}
                              className="p-2 rounded-xl bg-gray-100 hover:bg-black hover:text-white text-gray-800 border border-gray-300 transition-colors"
                              title="Edit Product"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 rounded-xl bg-red-50 hover:bg-red-600 hover:text-white text-red-600 border border-red-200 transition-colors"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile View Product Cards Grid */}
            <div className="block md:hidden space-y-3">
              {filteredAdminProducts.length === 0 ? (
                <div className="p-8 text-center bg-white rounded-2xl border border-gray-200 text-xs text-gray-500">
                  No products found.
                </div>
              ) : (
                filteredAdminProducts.map((p) => (
                  <div key={p.id} className="bg-white p-4 rounded-2xl border border-gray-200 space-y-3 shadow-sm text-left">
                    <div className="flex items-start gap-3">
                      <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded-xl border border-gray-200 shrink-0" />
                      <div className="space-y-1 min-w-0 flex-1">
                        <span className="bg-gray-100 text-gray-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-gray-200 inline-block">
                          {p.category}
                        </span>
                        <h4 className="font-serif text-sm font-bold text-gray-900 truncate">{p.name}</h4>
                        <span className="text-[10px] text-gray-400 font-mono block">ID: {p.id}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${p.inStock ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-red-100 text-red-800 border border-red-200'}`}>
                        {p.inStock ? 'Active' : 'Out of Stock'}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setIsNewProduct(false);
                            setEditingProduct(p);
                            setProductForm(p);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-black hover:text-white text-gray-800 border border-gray-300 text-xs font-semibold flex items-center gap-1 transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-600 hover:text-white text-red-600 border border-red-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* WEBSITE COPY & ALL SECTION HEADINGS TAB */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl border border-gray-200 p-5 sm:p-8 space-y-8 max-w-4xl shadow-sm text-left">
            <div className="space-y-1 border-b border-gray-200 pb-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">Website Content & Section Titles</h2>
              <p className="text-xs text-gray-500">Edit all section titles, subtitles, slogans, and contact details displayed on the live website.</p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-8">

              {/* 1. Hero & Branding Slogans */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-800 bg-gray-100 p-2.5 rounded-xl border border-gray-200">
                  1. Hero Section & Main Slogans
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Hero English Title / Slogan
                    </label>
                    <input
                      type="text"
                      value={settingsForm.heroTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, heroTitle: e.target.value, sloganEn: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Hero Amharic Subtitle (አማርኛ)
                    </label>
                    <input
                      type="text"
                      value={settingsForm.heroSubtitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, heroSubtitle: e.target.value, sloganAm: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
              </div>

              {/* 2. About Us Section */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-800 bg-gray-100 p-2.5 rounded-xl border border-gray-200">
                  2. About Us Section
                </h3>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                    Company Short Story & Craftsmanship Statement
                  </label>
                  <textarea
                    rows={3}
                    value={settingsForm.aboutStory}
                    onChange={(e) => setSettingsForm({ ...settingsForm, aboutStory: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl p-3 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black leading-relaxed"
                  />
                </div>
              </div>

              {/* 3. Why Choose Master Furniture */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-800 bg-gray-100 p-2.5 rounded-xl border border-gray-200">
                  3. Why Choose Section
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Why Choose Title
                    </label>
                    <input
                      type="text"
                      value={settingsForm.whyChooseTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, whyChooseTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Why Choose Subtitle
                    </label>
                    <input
                      type="text"
                      value={settingsForm.whyChooseSubtitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, whyChooseSubtitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Catalog & Partitions & Portfolio */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-800 bg-gray-100 p-2.5 rounded-xl border border-gray-200">
                  4. Furniture Catalog & Portfolio Sections
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Furniture Catalog & Partition Title
                    </label>
                    <input
                      type="text"
                      value={settingsForm.catalogTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, catalogTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Featured Portfolio & Client Projects Title
                    </label>
                    <input
                      type="text"
                      value={settingsForm.portfolioTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, portfolioTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
              </div>

              {/* 5. Process & Leadership */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-800 bg-gray-100 p-2.5 rounded-xl border border-gray-200">
                  5. Manufacturing Process & Leadership
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Timber to Executive Masterpiece Title
                    </label>
                    <input
                      type="text"
                      value={settingsForm.processTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, processTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Meet Our Atelier Leadership Title
                    </label>
                    <input
                      type="text"
                      value={settingsForm.leadershipTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, leadershipTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
              </div>

              {/* 6. Trust, FAQ & News */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-800 bg-gray-100 p-2.5 rounded-xl border border-gray-200">
                  6. Trust, Inquiries & Architectural Trends
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Trusted by Leaders Title
                    </label>
                    <input
                      type="text"
                      value={settingsForm.trustTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, trustTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Client Inquiries & Answers Title
                    </label>
                    <input
                      type="text"
                      value={settingsForm.faqTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, faqTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Latest News & Trends Title
                    </label>
                    <input
                      type="text"
                      value={settingsForm.newsTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, newsTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
              </div>

              {/* 7. Contact & Support Info */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-800 bg-gray-100 p-2.5 rounded-xl border border-gray-200">
                  7. Contact Section & Direct Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Contact Section Title (Let's Talk Furniture)
                    </label>
                    <input
                      type="text"
                      value={settingsForm.contactTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, contactTitle: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800 font-semibold px-8 py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 w-full sm:w-auto"
                >
                  <Save className="w-4 h-4" />
                  <span>Save & Publish All Live Section Titles</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {/* EDIT / CREATE PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-3xl p-5 sm:p-8 space-y-5 text-left max-h-[92vh] overflow-y-auto shadow-2xl">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
              {isNewProduct ? 'Post New Furniture Item' : `Edit Item: ${productForm.name}`}
            </h2>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                  Product Name / Title
                </label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g. Reception Desk 08 — Master Furniture"
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                    Category Partition
                  </label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                  >
                    {CATEGORIES.filter(c => c.name !== 'All').map(cat => (
                      <option key={cat.name} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                    Dimensions / Specs
                  </label>
                  <input
                    type="text"
                    value={productForm.dimensions || ''}
                    onChange={(e) => setProductForm({ ...productForm, dimensions: e.target.value })}
                    placeholder="e.g. W: 240cm x D: 90cm x H: 75cm"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                  Image Path or Upload
                </label>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <input
                    type="text"
                    required
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    placeholder="/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg"
                    className="flex-1 bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-black"
                  />
                  <label className="bg-gray-100 hover:bg-black hover:text-white border border-gray-300 text-gray-800 text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer flex items-center justify-center gap-1.5 transition-all">
                    <Upload className="w-4 h-4" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1 uppercase tracking-wider">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Craftsmanship & build details..."
                  className="w-full bg-white border border-gray-300 rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-black"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 pt-1">
                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.featured || false}
                    onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                    className="rounded bg-white border-gray-300 text-black focus:ring-0"
                  />
                  <span>Feature on Hero Showcase</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStock !== false}
                    onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                    className="rounded bg-white border-gray-300 text-black focus:ring-0"
                  />
                  <span>Available in Stock</span>
                </label>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-500 hover:text-gray-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800 font-semibold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all flex-1 sm:flex-none"
                >
                  <Save className="w-4 h-4" />
                  <span>{isNewProduct ? 'Publish Product' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
