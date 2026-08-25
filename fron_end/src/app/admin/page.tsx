'use client';

import React, { useState, useEffect } from 'react';
import {
  Lock,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Save,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  LayoutDashboard,
  Package,
  Settings,
  ArrowLeft,
  Sparkles,
  Search,
  Upload
} from 'lucide-react';
import { CATEGORIES } from '@/data/products';
import { Product } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

export default function AdminPage() {
  // Auth state
  const [token, setToken] = useState<string | null>(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Active tab state
  const [activeTab, setActiveTab] = useState<'products' | 'settings'>('products');

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [productSearch, setProductSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    subtitle: '',
    category: 'Standard Office Tables',
    price: 15000,
    originalPrice: undefined,
    image: '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
    description: '',
    dimensions: 'Standard Dimensions',
    featured: false,
    inStock: true,
  });

  // Upload state
  const [uploadingImage, setUploadingImage] = useState(false);

  // Website Settings state
  const [settingsForm, setSettingsForm] = useState({
    sloganEn: 'WE PRIORITIZE YOUR COMFORT !',
    sloganAm: 'ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !',
    phone: '0911069599',
    email: 'info@masterfurniture.com',
    telegram: '@Masterdesign99',
    address: 'Addis Ababa, Ethiopia',
    aboutStory: 'We design and craft high quality furniture that brings elegance, comfort and style to your home and office.',
  });

  // Notification state
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Check saved token on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('mf_admin_token');
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // Fetch data when authenticated
  useEffect(() => {
    if (token) {
      fetchProducts();
      fetchSettings();
    }
  }, [token]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3500);
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.warn('API unreachable, operating in local mode');
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/settings`);
      if (res.ok) {
        const data = await res.json();
        setSettingsForm(data);
      }
    } catch (err) {
      console.warn('API unreachable for settings');
    }
  };

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setToken(data.token);
        localStorage.setItem('mf_admin_token', data.token);
        showToast('Successfully logged into Admin Panel!');
      } else {
        // Fallback for offline demo login
        if (loginForm.username === 'admin' && (loginForm.password === 'admin123' || loginForm.password === 'masterfurniture2026')) {
          const demoToken = 'demo-admin-token';
          setToken(demoToken);
          localStorage.setItem('mf_admin_token', demoToken);
          showToast('Logged in (Local Offline Mode)');
        } else {
          setLoginError(data.message || 'Invalid username or password');
        }
      }
    } catch (err) {
      // Local fallback
      if (loginForm.username === 'admin' && (loginForm.password === 'admin123' || loginForm.password === 'masterfurniture2026')) {
        const demoToken = 'demo-admin-token';
        setToken(demoToken);
        localStorage.setItem('mf_admin_token', demoToken);
        showToast('Logged in (Local Demo Mode)');
      } else {
        setLoginError('Cannot connect to backend server. Check backend status.');
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('mf_admin_token');
  };

  // Image Upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setProductForm(prev => ({ ...prev, image: data.imageUrl }));
        showToast('Image uploaded successfully!');
      } else {
        showToast('Image upload failed', 'error');
      }
    } catch (err) {
      showToast('Image upload API error', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  // Save Product (Create or Update)
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isNewProduct) {
        const res = await fetch(`${API_BASE_URL}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productForm),
        });

        if (res.ok) {
          showToast('Product published successfully!');
          fetchProducts();
          setEditingProduct(null);
        } else {
          showToast('Failed to save product', 'error');
        }
      } else if (editingProduct) {
        const res = await fetch(`${API_BASE_URL}/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productForm),
        });

        if (res.ok) {
          showToast('Product updated successfully!');
          fetchProducts();
          setEditingProduct(null);
        } else {
          showToast('Failed to update product', 'error');
        }
      }
    } catch (err) {
      showToast('Error connecting to API server', 'error');
    }
  };

  // Delete Product
  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        showToast('Product deleted from inventory');
        fetchProducts();
      } else {
        showToast('Failed to delete product', 'error');
      }
    } catch (err) {
      showToast('Error connecting to server', 'error');
    }
  };

  // Save Website Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_BASE_URL}/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm),
      });

      if (res.ok) {
        showToast('Website copy & slogans updated live!');
      } else {
        showToast('Failed to update settings', 'error');
      }
    } catch (err) {
      showToast('Error saving settings', 'error');
    }
  };

  // Filtered Products for Admin Search
  const filteredAdminProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  // --- LOGIN SCREEN ---
  if (!token) {
    return (
      <div className="min-h-screen bg-[#07090C] text-white flex items-center justify-center p-4 selection:bg-amber-500/30 selection:text-amber-200">
        <div className="w-full max-w-md glass-dark rounded-3xl border border-amber-500/30 p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-white border border-amber-500/40 p-1.5 mx-auto shadow-xl shadow-amber-500/20 flex items-center justify-center">
              <img src="/images/mesterimage/logo.PNG" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold tracking-tight text-white">MASTER FURNITURE</h1>
              <p className="text-xs text-amber-400 font-mono tracking-widest uppercase">Admin Management Console</p>
            </div>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="text-xs font-semibold text-zinc-300 block mb-1.5 uppercase tracking-wider">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                placeholder="admin"
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-300 block mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full gold-gradient-bg text-black font-semibold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-xl shadow-amber-500/20"
            >
              <Lock className="w-4 h-4" />
              <span>{loginLoading ? 'Authenticating...' : 'Sign In to Admin Dashboard'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 text-center text-[11px] text-zinc-500 font-mono">
            <span>Default Admin: admin / masterfurniture2026</span>
          </div>
        </div>
      </div>
    );
  }

  // --- ADMIN DASHBOARD INTERFACE ---
  return (
    <div className="min-h-screen bg-[#07090C] text-white flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-2xl shadow-2xl border text-xs font-medium flex items-center gap-2.5 animate-in slide-in-from-top duration-300 ${notification.type === 'success' ? 'bg-emerald-950 border-emerald-500/50 text-emerald-200' : 'bg-red-950 border-red-500/50 text-red-200'}`}>
          {notification.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-red-400" />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Top Admin Header Bar */}
      <header className="bg-[#0B0D10] border-b border-amber-500/20 py-4 px-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-white border border-amber-500/40 p-1 flex items-center justify-center">
              <img src="/images/mesterimage/logo.PNG" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold text-white tracking-wider">MASTER FURNITURE</h1>
              <span className="text-[10px] text-amber-400 font-mono tracking-widest uppercase">Admin Portal</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              className="text-xs font-semibold text-zinc-300 hover:text-amber-400 flex items-center gap-1.5 bg-zinc-900 border border-white/10 px-3.5 py-2 rounded-xl transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Public Live Site</span>
            </a>

            <button
              onClick={handleLogout}
              className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 px-3.5 py-2 rounded-xl transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-8 text-left">
        {/* Admin Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all border ${activeTab === 'products' ? 'gold-gradient-bg text-black border-amber-400 shadow-lg shadow-amber-500/20' : 'bg-zinc-900 text-zinc-400 border-white/10 hover:text-white'}`}
            >
              <Package className="w-4 h-4" />
              <span>Products & Partitions Manager</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all border ${activeTab === 'settings' ? 'gold-gradient-bg text-black border-amber-400 shadow-lg shadow-amber-500/20' : 'bg-zinc-900 text-zinc-400 border-white/10 hover:text-white'}`}
            >
              <Settings className="w-4 h-4" />
              <span>Website Copy & Slogans</span>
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
                  price: 25000,
                  originalPrice: undefined,
                  image: '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
                  description: '',
                  dimensions: 'Standard Dimensions',
                  featured: false,
                  inStock: true,
                });
                setEditingProduct({} as Product);
              }}
              className="gold-gradient-bg text-black font-semibold px-5 py-2.5 rounded-full text-xs flex items-center gap-2 hover:brightness-110 shadow-lg shadow-amber-500/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Furniture Item</span>
            </button>
          )}
        </div>

        {/* PRODUCTS MANAGEMENT TAB */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search products by title or partition category..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                />
                <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
              <span className="text-xs text-zinc-400 font-mono">Total Items: {filteredAdminProducts.length}</span>
            </div>

            {/* Products Data Table */}
            <div className="glass-dark rounded-3xl border border-white/10 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900/90 text-amber-400 uppercase tracking-wider font-mono text-[11px] border-b border-white/10">
                    <tr>
                      <th className="py-4 px-6">Product</th>
                      <th className="py-4 px-6">Category Partition</th>
                      <th className="py-4 px-6">Price (ETB)</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-zinc-300">
                    {filteredAdminProducts.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-zinc-500">
                          No products found. Click "Add New Furniture Item" to create one.
                        </td>
                      </tr>
                    ) : (
                      filteredAdminProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-4 px-6 flex items-center gap-3">
                            <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded-xl border border-white/10" />
                            <div>
                              <span className="font-semibold text-white text-sm block">{p.name}</span>
                              <span className="text-[11px] text-zinc-400 font-mono">{p.id}</span>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="bg-amber-500/10 border border-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-[11px] font-mono">
                              {p.category}
                            </span>
                          </td>
                          <td className="py-4 px-6 font-mono font-bold text-white text-sm">
                            ETB {p.price.toLocaleString()}
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${p.inStock ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}>
                              {p.inStock ? 'Active / In Stock' : 'Out of Stock'}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right space-x-2">
                            <button
                              onClick={() => {
                                setIsNewProduct(false);
                                setEditingProduct(p);
                                setProductForm(p);
                              }}
                              className="p-2 rounded-xl bg-zinc-800 hover:bg-amber-500 hover:text-black text-amber-400 transition-colors"
                              title="Edit Product"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 rounded-xl bg-zinc-800 hover:bg-red-500 hover:text-white text-red-400 transition-colors"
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
          </div>
        )}

        {/* WEBSITE COPY & SLOGANS TAB */}
        {activeTab === 'settings' && (
          <div className="glass-dark rounded-3xl border border-white/10 p-8 space-y-6 max-w-3xl">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-bold text-white">Live Website Content & Slogans</h2>
              <p className="text-xs text-zinc-400">Update bilingual brand slogans, phone numbers, and company info.</p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1.5 uppercase tracking-wider">
                    English Slogan
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.sloganEn}
                    onChange={(e) => setSettingsForm({ ...settingsForm, sloganEn: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1.5 uppercase tracking-wider">
                    Amharic Slogan (አማርኛ)
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.sloganAm}
                    onChange={(e) => setSettingsForm({ ...settingsForm, sloganAm: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1.5 uppercase tracking-wider">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1.5 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1.5 uppercase tracking-wider">
                    Telegram Handle
                  </label>
                  <input
                    type="text"
                    value={settingsForm.telegram}
                    onChange={(e) => setSettingsForm({ ...settingsForm, telegram: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1.5 uppercase tracking-wider">
                  Company About Us Story
                </label>
                <textarea
                  rows={4}
                  value={settingsForm.aboutStory}
                  onChange={(e) => setSettingsForm({ ...settingsForm, aboutStory: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-amber-400 leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="gold-gradient-bg text-black font-semibold px-8 py-3.5 rounded-xl text-xs flex items-center gap-2 hover:brightness-110 transition-all shadow-xl shadow-amber-500/20"
              >
                <Save className="w-4 h-4" />
                <span>Save & Publish Live Changes</span>
              </button>
            </form>
          </div>
        )}
      </main>

      {/* EDIT / CREATE PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in">
          <div className="relative w-full max-w-2xl glass-dark border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6 text-left max-h-[90vh] overflow-y-auto">
            <h2 className="font-serif text-2xl font-bold text-white">
              {isNewProduct ? 'Post New Furniture Item' : `Edit Item: ${productForm.name}`}
            </h2>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1 uppercase tracking-wider">
                  Product Name / Title
                </label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g. Reception Desk 08 — Master Furniture"
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1 uppercase tracking-wider">
                    Category Partition
                  </label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    {CATEGORIES.filter(c => c.name !== 'All').map(cat => (
                      <option key={cat.name} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1 uppercase tracking-wider">
                    Price in ETB (Birr)
                  </label>
                  <input
                    type="number"
                    required
                    value={productForm.price || ''}
                    onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                    placeholder="45000"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1 uppercase tracking-wider">
                  Image Path or Upload
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    required
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    placeholder="/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg"
                    className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <label className="bg-zinc-800 hover:bg-amber-500 hover:text-black text-amber-400 text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-1.5 transition-all">
                    <Upload className="w-4 h-4" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1 uppercase tracking-wider">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Craftsmanship & build details..."
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.featured || false}
                    onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                    className="rounded bg-zinc-900 border-white/10 text-amber-400 focus:ring-0"
                  />
                  <span>Feature on Hero Carousel</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStock !== false}
                    onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                    className="rounded bg-zinc-900 border-white/10 text-amber-400 focus:ring-0"
                  />
                  <span>Available in Stock</span>
                </label>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gold-gradient-bg text-black font-semibold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 hover:brightness-110 shadow-lg shadow-amber-500/20"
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
