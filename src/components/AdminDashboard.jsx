import React, { useState, useEffect } from 'react';
import { X, LayoutDashboard, Package, ShoppingCart, MessageSquare, Plus, Edit, Trash2, CheckCircle2, Upload, ShieldCheck, LogOut, SlidersHorizontal, AlertTriangle, Users, Truck, Tag, Search, Filter, FolderPlus, Layers, ExternalLink, Save, Eye, EyeOff, Menu } from 'lucide-react';

export default function AdminDashboard({
  isOpen,
  onClose,
  onLogout,
  products = [],
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  orders = [],
  onVerifyPayment,
  onUpdateOrderStatus,
  reviews = [],
  onToggleReviewVisibility,
  onDeleteReview,
  settings,
  onUpdateSettings
}) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('overview'); // overview, products, categories, coupons, orders, verification, reviews
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  
  // Category State
  const [categories, setCategories] = useState([
    { id: "cat_1", name: "Gifts" },
    { id: "cat_2", name: "Handmade" },
    { id: "cat_3", name: "Personalized" },
    { id: "cat_4", name: "Home Decor" },
    { id: "cat_5", name: "Accessories" },
    { id: "cat_6", name: "Special Gifts" }
  ]);
  const [newCatModalOpen, setNewCatModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);
  const [catToDelete, setCatToDelete] = useState(null);
  const [reassignCatName, setReassignCatName] = useState('Gifts');

  // Coupon State
  const [coupons, setCoupons] = useState([
    { id: "coup_1", code: "WELCOME10", discountType: "PERCENTAGE", discountValue: 10, minOrderValue: 0, active: true },
    { id: "coup_2", code: "CNMEMORIES", discountType: "FLAT_AMOUNT", discountValue: 100, minOrderValue: 499, active: true }
  ]);
  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [coupCode, setCoupCode] = useState('');
  const [coupType, setCoupType] = useState('PERCENTAGE');
  const [coupValue, setCoupValue] = useState(10);
  const [coupMinOrder, setCoupMinOrder] = useState(0);
  const [coupActive, setCoupActive] = useState(true);

  // Product Deletion State
  const [productToDelete, setProductToDelete] = useState(null);

  // Admin Product Filtering & Search State
  const [prodSearch, setProdSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [filterStock, setFilterStock] = useState('ALL');
  const [filterBadge, setFilterBadge] = useState('ALL');

  // Add/Edit Product Modal Form State
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [category, setCategory] = useState('Gifts');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(999);
  const [salePrice, setSalePrice] = useState(799);
  const [stock, setStock] = useState(20);
  const [featured, setFeatured] = useState(false);
  const [bestSeller, setBestSeller] = useState(false);
  const [newArrival, setNewArrival] = useState(true);
  const [customizationEnabled, setCustomizationEnabled] = useState(true);
  const [imageUrls, setImageUrls] = useState([
    'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
  ]);

  // Fetch categories & coupons from API
  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await fetch('/api/categories');
        if (res.ok) {
          const data = await res.json();
          if (data && data.length) setCategories(data);
        }
      } catch (err) {}
    };
    const fetchCoups = async () => {
      try {
        const res = await fetch('/api/coupons');
        if (res.ok) {
          const data = await res.json();
          if (data && data.length) setCoupons(data);
        }
      } catch (err) {}
    };
    fetchCats();
    fetchCoups();
  }, []);

  const handleImageFileUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrls(prev => [reader.result, ...prev]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddCategorySubmit = async (e) => {
    e?.preventDefault();
    if (!newCatName.trim()) return;

    const nameClean = newCatName.trim();
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameClean })
      });
      const data = await res.json();
      if (res.ok) {
        setCategories(prev => {
          if (prev.find(c => c.name.toLowerCase() === nameClean.toLowerCase())) return prev;
          return [...prev, data];
        });
        setCategory(data.name);
      }
    } catch (err) {
      const newCatObj = { id: 'cat_' + Date.now(), name: nameClean };
      setCategories(prev => [...prev, newCatObj]);
      setCategory(nameClean);
    }

    setNewCatName('');
    setNewCatModalOpen(false);
  };

  const handleUpdateCategorySubmit = async (e) => {
    e.preventDefault();
    if (!editingCategory || !newCatName.trim()) return;

    const nameClean = newCatName.trim();
    try {
      await fetch(`/api/categories/${editingCategory.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameClean })
      });
    } catch {}

    setCategories(prev => prev.map(c => c.id === editingCategory.id ? { ...c, name: nameClean } : c));
    setEditingCategory(null);
    setNewCatName('');
    setNewCatModalOpen(false);
  };

  const handleConfirmDeleteCategory = async () => {
    if (!catToDelete) return;

    try {
      await fetch(`/api/categories/${catToDelete.id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reassignCategoryName: reassignCatName })
      });
    } catch {}

    setCategories(prev => prev.filter(c => c.id !== catToDelete.id));
    setCatToDelete(null);
  };

  // COUPON HANDLERS
  const openAddCouponModal = () => {
    setEditingCoupon(null);
    setCoupCode('');
    setCoupType('PERCENTAGE');
    setCoupValue(10);
    setCoupMinOrder(0);
    setCoupActive(true);
    setCouponModalOpen(true);
  };

  const openEditCouponModal = (coup) => {
    setEditingCoupon(coup);
    setCoupCode(coup.code);
    setCoupType(coup.discountType);
    setCoupValue(coup.discountValue);
    setCoupMinOrder(coup.minOrderValue || 0);
    setCoupActive(coup.active !== false);
    setCouponModalOpen(true);
  };

  const handleCouponFormSubmit = async (e) => {
    e.preventDefault();
    if (!coupCode.trim()) return;

    const codeClean = coupCode.trim().toUpperCase();
    const payload = {
      code: codeClean,
      discountType: coupType,
      discountValue: Number(coupValue) || 0,
      minOrderValue: Number(coupMinOrder) || 0,
      active: coupActive
    };

    if (editingCoupon) {
      setCoupons(prev => prev.map(c => c.id === editingCoupon.id ? { ...c, ...payload } : c));
      try {
        await fetch(`/api/coupons/${editingCoupon.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch {}
    } else {
      const newCoupObj = { id: 'coup_' + Date.now(), ...payload };
      setCoupons(prev => [newCoupObj, ...prev]);
      try {
        await fetch('/api/coupons', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch {}
    }

    setCouponModalOpen(false);
  };

  const handleToggleCouponActive = async (coupId, currentActive) => {
    const nextVal = !currentActive;
    setCoupons(prev => prev.map(c => c.id === coupId ? { ...c, active: nextVal } : c));
    try {
      await fetch(`/api/coupons/${coupId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: nextVal })
      });
    } catch {}
  };

  const handleDeleteCoupon = async (coupId) => {
    setCoupons(prev => prev.filter(c => c.id !== coupId));
    try {
      await fetch(`/api/coupons/${coupId}`, { method: 'DELETE' });
    } catch {}
  };

  const openAddForm = () => {
    setEditingProduct(null);
    setName('');
    setCode('SSTM-PROD-' + Math.floor(100 + Math.random() * 900));
    setCategory(categories[0]?.name || 'Gifts');
    setDescription('');
    setPrice(999);
    setSalePrice(799);
    setStock(20);
    setFeatured(false);
    setBestSeller(false);
    setNewArrival(true);
    setCustomizationEnabled(true);
    setImageUrls(['https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80']);
    setProductFormOpen(true);
  };

  const openEditForm = (prod) => {
    setEditingProduct(prod);
    setName(prod.name);
    setCode(prod.code);
    setCategory(prod.category || 'Gifts');
    setDescription(prod.description);
    setPrice(prod.price);
    setSalePrice(prod.salePrice);
    setStock(prod.stock);
    setFeatured(prod.featured);
    setBestSeller(prod.bestSeller);
    setNewArrival(prod.newArrival);
    setCustomizationEnabled(prod.customizationEnabled);
    setImageUrls(prod.images && prod.images.length ? prod.images : ['https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80']);
    setProductFormOpen(true);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const productPayload = {
      id: editingProduct ? editingProduct.id : 'p_' + Date.now(),
      name: name || 'New Gift Item',
      code: code || ('SSTM-PROD-' + Math.floor(100 + Math.random() * 900)),
      category: category || 'Gifts',
      description: description || '',
      price: Number(price) || 0,
      salePrice: Number(salePrice) || Number(price) || 0,
      stock: Number(stock) || 0,
      featured,
      bestSeller,
      newArrival,
      customizationEnabled,
      images: imageUrls.length ? imageUrls : ['https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'],
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewCount: editingProduct ? editingProduct.reviewCount : 0
    };

    if (editingProduct) {
      onUpdateProduct(productPayload);
    } else {
      onAddProduct(productPayload);
    }
    setProductFormOpen(false);
  };

  const confirmDeleteProduct = () => {
    if (productToDelete) {
      onDeleteProduct(productToDelete.id);
      setProductToDelete(null);
    }
  };

  // Filter products for Admin Table
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(prodSearch.toLowerCase()) || 
                          p.code.toLowerCase().includes(prodSearch.toLowerCase());
    const matchesCategory = filterCategory === 'ALL' || p.category === filterCategory;
    const matchesStock = filterStock === 'ALL' ? true :
                         filterStock === 'IN' ? p.stock > 5 :
                         filterStock === 'LOW' ? (p.stock > 0 && p.stock <= 5) :
                         filterStock === 'OUT' ? p.stock <= 0 : true;
    const matchesBadge = filterBadge === 'ALL' ? true :
                         filterBadge === 'FEATURED' ? p.featured :
                         filterBadge === 'BESTSELLER' ? p.bestSeller :
                         filterBadge === 'NEW' ? p.newArrival : true;
    return matchesSearch && matchesCategory && matchesStock && matchesBadge;
  });

  // Metrics Calculations
  const totalSales = orders.filter(o => o.paymentStatus === 'Payment Verified').reduce((sum, o) => sum + (o.total || 0), 0);
  const totalProductsCount = products.length;
  const paymentProofPendingCount = orders.filter(o => o.paymentStatus === 'Payment Proof Submitted' || o.paymentStatus === 'Payment Verification Pending').length;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#FAF7F2',
      zIndex: 999,
      display: 'flex',
      width: '100vw',
      height: '100vh',
      overflow: 'hidden'
    }}>
      
      {/* 1. LEFT EXECUTIVE DARK WINE SIDEBAR */}
      <aside 
        className="admin-sidebar"
        style={{
          width: '260px',
          background: 'linear-gradient(180deg, #0A132C 0%, #0F1C3F 100%)',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          boxShadow: '4px 0 20px rgba(0,0,0,0.15)',
          zIndex: 10,
          transition: 'all 0.3s ease'
        }}
      >
        {/* Sidebar Brand Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem'
            }}>
              👑
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>SS Trendy Mart</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '3px' }}>Executive Portal 🛍️</div>
            </div>
          </div>

          <button 
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="mobile-close-btn"
            style={{ color: '#ffffff', display: 'none' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Sidebar Navigation Links */}
        <nav style={{ flexGrow: 1, padding: '1.25rem 0.85rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {[
            { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
            { id: 'products', label: `📦 Products (${products.length})`, icon: <Package size={18} /> },
            { id: 'categories', label: `📁 Categories (${categories.length})`, icon: <Layers size={18} /> },
            { id: 'coupons', label: `🏷️ Coupons (${coupons.length})`, icon: <Tag size={18} /> },
            { id: 'orders', label: `🛒 Orders (${orders.length})`, icon: <ShoppingCart size={18} /> },
            { id: 'verification', label: `💳 Payments (${paymentProofPendingCount})`, icon: <CheckCircle2 size={18} /> },
            { id: 'reviews', label: `⭐ Reviews (${reviews.length})`, icon: <MessageSquare size={18} /> }
          ].map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileSidebarOpen(false);
              }}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                fontWeight: activeTab === item.id ? 800 : 600,
                color: activeTab === item.id ? 'var(--primary-wine)' : 'rgba(255,255,255,0.85)',
                background: activeTab === item.id ? '#ffffff' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                transition: 'all 0.2s ease',
                textAlign: 'left'
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Sidebar Footer Logout Area */}
        <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.65rem' }}>LoggedIn as <strong>Admin 👑</strong></div>
          <button 
            type="button"
            onClick={onLogout}
            style={{
              width: '100%',
              padding: '0.65rem',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(255,255,255,0.15)',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.825rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <LogOut size={16} />
            <span>Logout Account</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN WORKSPACE CANVAS */}
      <main style={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden'
      }}>
        
        {/* Top Executive Workspace Bar */}
        <header style={{
          height: '75px',
          background: '#ffffff',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button 
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="mobile-hamburger-btn"
              style={{ color: 'var(--primary-wine)', display: 'none' }}
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 style={{ fontSize: '1.25rem', color: 'var(--primary-wine)', marginBottom: 0, textTransform: 'capitalize' }}>
                {activeTab === 'overview' ? 'Overview' : `${activeTab} Management`}
              </h1>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>SS Trendy Mart — Executive Dashboard 🏬</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button type="button" onClick={onClose} style={{ color: 'var(--text-muted)' }} title="Close Admin Portal">
              <X size={24} />
            </button>
          </div>
        </header>

        {/* WORKSPACE BODY CONTENT */}
        <div style={{ flexGrow: 1, padding: '1.25rem', overflowY: 'auto' }}>
          
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'overview' && (
            <div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '1rem',
                marginBottom: '2rem'
              }} className="perspective-container">
                
                {/* 3D Dashboard Card 1: Today's Revenue */}
                <div className="card-3d" style={{ background: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: 700 }}>💰 Total Revenue</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-wine)', marginTop: '0.2rem' }}>₹{totalSales.toLocaleString('en-IN')}</div>
                </div>

                {/* 3D Dashboard Card 2: Total Products */}
                <div className="card-3d" style={{ background: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: 700 }}>📦 Total Products</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-dark)', marginTop: '0.2rem' }}>{totalProductsCount}</div>
                </div>

                {/* 3D Dashboard Card 3: Orders Count */}
                <div className="card-3d" style={{ background: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: 700 }}>🛒 Orders Count</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-dark)', marginTop: '0.2rem' }}>{orders.length}</div>
                </div>

                {/* 3D Dashboard Card 4: Active Coupons */}
                <div className="card-3d" style={{ background: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: 700 }}>🏷️ Active Coupons</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-dark)', marginTop: '0.2rem' }}>{coupons.filter(c => c.active !== false).length}</div>
                </div>

                {/* 3D Dashboard Card 5: Pending Verification */}
                <div className="card-3d" style={{ background: '#FFF3E0', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid #FFE0B2' }}>
                  <div style={{ fontSize: '0.775rem', color: '#E65100', fontWeight: 700 }}>⚠️ Pending Proofs</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#E65100', marginTop: '0.2rem' }}>{paymentProofPendingCount}</div>
                </div>
              </div>

              <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-wine)', marginBottom: '0.85rem' }}>Quick Actions</h3>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button type="button" onClick={() => setActiveTab('verification')} className="btn-primary btn-3d" style={{ padding: '0.65rem 1.1rem', fontSize: '0.85rem' }}>
                  <CheckCircle2 size={16} />
                  <span>Verify Payments ({paymentProofPendingCount})</span>
                </button>

                <button type="button" onClick={() => setActiveTab('coupons')} className="btn-secondary btn-3d" style={{ padding: '0.65rem 1.1rem', fontSize: '0.85rem' }}>
                  <Tag size={16} />
                  <span>Manage Coupons ({coupons.length})</span>
                </button>

                <button type="button" onClick={openAddForm} className="btn-primary btn-3d" style={{ padding: '0.65rem 1.1rem', fontSize: '0.85rem', touchAction: 'manipulation' }}>
                  <Plus size={16} />
                  <span>+ Add New Product</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS */}
          {activeTab === 'products' && (
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', flexGrow: 1 }}>
                  <div style={{ position: 'relative', flexGrow: 1, minWidth: '160px' }}>
                    <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input 
                      type="text"
                      placeholder="Search Products..."
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                      style={{ width: '100%', padding: '0.55rem 0.75rem 0.55rem 2.2rem', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', fontSize: '16px' }}
                    />
                  </div>

                  {/* STOCK FILTER OPTIONS */}
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    <button type="button" onClick={() => setFilterStock('ALL')} style={{ padding: '0.4rem 0.75rem', fontSize: '0.775rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: filterStock === 'ALL' ? 'var(--primary-wine)' : '#fff', color: filterStock === 'ALL' ? '#fff' : 'var(--text-dark)', fontWeight: 700, cursor: 'pointer' }}>All Stock</button>
                    <button type="button" onClick={() => setFilterStock('IN')} style={{ padding: '0.4rem 0.75rem', fontSize: '0.775rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: filterStock === 'IN' ? '#2D6A4F' : '#fff', color: filterStock === 'IN' ? '#fff' : '#2D6A4F', fontWeight: 700, cursor: 'pointer' }}>In Stock</button>
                    <button type="button" onClick={() => setFilterStock('LOW')} style={{ padding: '0.4rem 0.75rem', fontSize: '0.775rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: filterStock === 'LOW' ? '#E65100' : '#fff', color: filterStock === 'LOW' ? '#fff' : '#E65100', fontWeight: 700, cursor: 'pointer' }}>Low (≤5)</button>
                    <button type="button" onClick={() => setFilterStock('OUT')} style={{ padding: '0.4rem 0.75rem', fontSize: '0.775rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: filterStock === 'OUT' ? '#A4161A' : '#fff', color: filterStock === 'OUT' ? '#fff' : '#A4161A', fontWeight: 700, cursor: 'pointer' }}>Out of Stock</button>
                  </div>
                </div>

                <button type="button" onClick={openAddForm} className="btn-primary btn-3d" style={{ padding: '0.55rem 1rem', fontSize: '0.85rem', touchAction: 'manipulation' }}>
                  <Plus size={16} />
                  <span>+ Add Product</span>
                </button>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', minWidth: '600px' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-cream)', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>
                      <th style={{ padding: '0.75rem' }}>Image</th>
                      <th style={{ padding: '0.75rem' }}>Product / Code</th>
                      <th style={{ padding: '0.75rem' }}>Category</th>
                      <th style={{ padding: '0.75rem' }}>Price</th>
                      <th style={{ padding: '0.75rem' }}>Stock Status</th>
                      <th style={{ padding: '0.75rem' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={6} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                          No products in catalog. Click "+ Add Product" to create your first item.
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((p) => (
                        <tr key={p.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          <td style={{ padding: '0.75rem' }}>
                            <img src={p.images[0]} alt={p.name} style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-sm)', objectFit: 'contain', objectPosition: 'center', background: 'var(--bg-beige)', padding: '2px', border: '1px solid var(--border-subtle)' }} />
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <div style={{ fontWeight: 700 }}>{p.name}</div>
                            <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>{p.code}</div>
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <span style={{ background: 'var(--bg-cream)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-wine)' }}>
                              {p.category || 'Gifts'}
                            </span>
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <strong style={{ color: 'var(--primary-wine)' }}>₹{p.salePrice}</strong>
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <span style={{
                              background: p.stock > 5 ? '#E8F5E9' : p.stock > 0 ? '#FFF3E0' : '#FFEBEE',
                              color: p.stock > 5 ? '#2D6A4F' : p.stock > 0 ? '#E65100' : '#A4161A',
                              padding: '0.2rem 0.6rem',
                              borderRadius: 'var(--radius-full)',
                              fontSize: '0.75rem',
                              fontWeight: 700
                            }}>
                              {p.stock > 5 ? `In Stock (${p.stock})` : p.stock > 0 ? `Low (${p.stock})` : 'Out of Stock (0)'}
                            </span>
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button type="button" onClick={() => openEditForm(p)} style={{ color: 'var(--primary-wine)' }}><Edit size={16} /></button>
                              <button type="button" onClick={() => setProductToDelete(p)} style={{ color: '#A4161A' }}><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeTab === 'categories' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-wine)', marginBottom: 0 }}>Category Management</h3>
                <button 
                  type="button"
                  onClick={() => {
                    setEditingCategory(null);
                    setNewCatName('');
                    setNewCatModalOpen(true);
                  }} 
                  className="btn-primary btn-3d"
                  style={{ padding: '0.55rem 1rem', fontSize: '0.85rem', touchAction: 'manipulation' }}
                >
                  <FolderPlus size={16} />
                  <span>+ Add Category</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                {categories.map((cat) => (
                  <div key={cat.id} style={{ background: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-wine)', fontWeight: 800 }}>{cat.name}</h4>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" onClick={() => { setEditingCategory(cat); setNewCatName(cat.name); setNewCatModalOpen(true); }} style={{ color: 'var(--primary-wine)' }}><Edit size={16} /></button>
                        <button type="button" onClick={() => setCatToDelete(cat)} style={{ color: '#A4161A' }}><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: COUPONS MANAGEMENT */}
          {activeTab === 'coupons' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-wine)', marginBottom: 0 }}>Coupon & Promo Codes</h3>
                <button 
                  type="button"
                  onClick={openAddCouponModal}
                  className="btn-primary btn-3d"
                  style={{ padding: '0.55rem 1rem', fontSize: '0.85rem', touchAction: 'manipulation' }}
                >
                  <Plus size={16} />
                  <span>+ Add Coupon Code</span>
                </button>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', minWidth: '600px' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-cream)', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>
                      <th style={{ padding: '0.75rem' }}>Coupon Code</th>
                      <th style={{ padding: '0.75rem' }}>Discount</th>
                      <th style={{ padding: '0.75rem' }}>Min Order</th>
                      <th style={{ padding: '0.75rem' }}>Status</th>
                      <th style={{ padding: '0.75rem' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coupons.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                          No coupon codes created yet. Click "+ Add Coupon Code" to create your first promo discount.
                        </td>
                      </tr>
                    ) : (
                      coupons.map((coup) => (
                        <tr key={coup.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          <td style={{ padding: '0.75rem' }}>
                            <span style={{ fontWeight: 800, color: 'var(--primary-wine)', background: 'var(--bg-cream)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', letterSpacing: '0.05em' }}>
                              {coup.code}
                            </span>
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <strong>{coup.discountType === 'PERCENTAGE' ? `${coup.discountValue}% OFF` : `₹${coup.discountValue} OFF`}</strong>
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <span>{coup.minOrderValue > 0 ? `₹${coup.minOrderValue}` : 'No Minimum'}</span>
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <button 
                              type="button" 
                              onClick={() => handleToggleCouponActive(coup.id, coup.active !== false)}
                              className="btn-secondary btn-3d"
                              style={{ padding: '0.25rem 0.65rem', fontSize: '0.75rem', background: coup.active !== false ? '#E8F5E9' : '#FFEBEE', color: coup.active !== false ? '#2D6A4F' : '#A4161A', fontWeight: 700 }}
                            >
                              {coup.active !== false ? 'Active ✓' : 'Inactive ✖'}
                            </button>
                          </td>
                          <td style={{ padding: '0.75rem' }}>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button type="button" onClick={() => openEditCouponModal(coup)} style={{ color: 'var(--primary-wine)' }}><Edit size={16} /></button>
                              <button type="button" onClick={() => handleDeleteCoupon(coup.id)} style={{ color: '#A4161A' }}><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: ORDERS */}
          {activeTab === 'orders' && (
            <div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-wine)', marginBottom: '1.25rem' }}>Customer Orders</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {orders.map((ord) => (
                  <div key={ord.orderId} style={{ padding: '1.25rem', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.65rem', marginBottom: '0.65rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div>
                        <strong style={{ fontSize: '1rem', color: 'var(--primary-wine)' }}>{ord.orderId}</strong>
                        <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>{ord.customer?.fullName}</span>
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-wine)' }}>₹{ord.total}</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: <strong>{ord.orderStatus}</strong> | Courier: {ord.courierName || 'None'}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: PAYMENT VERIFICATION */}
          {activeTab === 'verification' && (
            <div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-wine)', marginBottom: '1.25rem' }}>Payment Proof Verification</h3>
              {orders.filter(o => o.paymentStatus === 'Payment Proof Submitted' || o.paymentStatus === 'Payment Verification Pending').length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)', background: '#ffffff', borderRadius: 'var(--radius-md)' }}>
                  No pending payment proofs to verify.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {orders.filter(o => o.paymentStatus === 'Payment Proof Submitted' || o.paymentStatus === 'Payment Verification Pending').map((ord) => (
                    <div key={ord.orderId} style={{ padding: '1.25rem', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                          <strong style={{ fontSize: '1.05rem', color: 'var(--primary-wine)' }}>{ord.orderId}</strong>
                          <div style={{ fontSize: '0.85rem' }}>Customer: {ord.customer?.fullName} (+91 {ord.customer?.phone})</div>
                          <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary-wine)' }}>Total: ₹{ord.total}</div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button type="button" onClick={() => onVerifyPayment(ord.orderId, 'Payment Verified')} className="btn-primary btn-3d" style={{ padding: '0.4rem 0.85rem', fontSize: '0.775rem', background: '#2D6A4F' }}>Verify</button>
                          <button type="button" onClick={() => onVerifyPayment(ord.orderId, 'Payment Rejected', 'Invalid screenshot')} className="btn-secondary btn-3d" style={{ padding: '0.4rem 0.85rem', fontSize: '0.775rem', color: '#A4161A' }}>Reject</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 7: REVIEWS */}
          {activeTab === 'reviews' && (
            <div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-wine)', marginBottom: '1.25rem' }}>Reviews Moderation</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {reviews.map((rev) => (
                  <div key={rev.id} style={{ padding: '1.1rem', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div>
                      <strong style={{ fontSize: '0.95rem', color: 'var(--primary-wine)' }}>{rev.customerName}</strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', marginLeft: '0.5rem' }}>★ {rev.rating}</span>
                      <p style={{ fontSize: '0.85rem', fontStyle: 'italic', margin: '0.2rem 0' }}>"{rev.review}"</p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button type="button" onClick={() => onToggleReviewVisibility(rev.id, !(rev.published !== false))} className="btn-secondary btn-3d" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}>
                        {rev.published !== false ? 'Hide' : 'Publish'}
                      </button>
                      <button type="button" onClick={() => onDeleteReview(rev.id)} style={{ color: '#A4161A', padding: '0.35rem' }}><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* 3. MODAL: ADD / EDIT PRODUCT FORM */}
      {productFormOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(6px)',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          overflowY: 'auto'
        }}>
          <div className="glass-card" style={{
            background: '#ffffff',
            width: '95vw',
            maxWidth: '650px',
            maxHeight: '92vh',
            overflowY: 'auto',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem 1.5rem',
            position: 'relative'
          }}>
            <button type="button" onClick={() => setProductFormOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--text-muted)' }}>
              <X size={24} />
            </button>

            <h3 style={{ fontSize: '1.4rem', color: 'var(--primary-wine)', fontWeight: 800, marginBottom: '1.25rem' }}>
              {editingProduct ? 'Edit Product' : '+ Add New Product'}
            </h3>

            <form onSubmit={handleProductSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.3rem' }}>Product Name *</label>
                <input required type="text" placeholder="e.g. Custom LED Memory Frame" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.3rem' }}>Product Code</label>
                  <input type="text" value={code} onChange={(e) => setCode(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>Category *</label>
                    <button type="button" onClick={() => { setNewCatName(''); setEditingCategory(null); setNewCatModalOpen(true); }} style={{ fontSize: '0.75rem', color: 'var(--primary-wine)', fontWeight: 700 }}>+ Add Category</button>
                  </div>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }}>
                    {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.3rem' }}>Description</label>
                <textarea rows={3} placeholder="Enter product specifications, material quality, lighting features..." value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, marginBottom: '0.3rem' }}>MRP (₹)</label>
                  <input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, marginBottom: '0.3rem' }}>Sale Price (₹) *</label>
                  <input type="number" required value={salePrice} onChange={(e) => setSalePrice(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, marginBottom: '0.3rem' }}>Stock Quantity *</label>
                  <input type="number" required value={stock} onChange={(e) => setStock(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
                </div>
              </div>

              {/* QUICK STOCK PRESET OPTION BUTTONS */}
              <div>
                <label style={{ display: 'block', fontSize: '0.775rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Quick Stock Option Buttons:</label>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button type="button" onClick={() => setStock(0)} style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', borderRadius: 'var(--radius-full)', background: Number(stock) === 0 ? '#A4161A' : '#FFEBEE', color: Number(stock) === 0 ? '#fff' : '#A4161A', fontWeight: 700, border: '1px solid #A4161A', cursor: 'pointer' }}>Out of Stock (0)</button>
                  <button type="button" onClick={() => setStock(5)} style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', borderRadius: 'var(--radius-full)', background: Number(stock) === 5 ? '#E65100' : '#FFF3E0', color: Number(stock) === 5 ? '#fff' : '#E65100', fontWeight: 700, border: '1px solid #E65100', cursor: 'pointer' }}>Low Stock (5)</button>
                  <button type="button" onClick={() => setStock(20)} style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', borderRadius: 'var(--radius-full)', background: Number(stock) === 20 ? '#2D6A4F' : '#E8F5E9', color: Number(stock) === 20 ? '#fff' : '#2D6A4F', fontWeight: 700, border: '1px solid #2D6A4F', cursor: 'pointer' }}>In Stock (20)</button>
                  <button type="button" onClick={() => setStock(50)} style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', borderRadius: 'var(--radius-full)', background: Number(stock) === 50 ? 'var(--primary-wine)' : 'var(--bg-cream)', color: Number(stock) === 50 ? '#fff' : 'var(--primary-wine)', fontWeight: 700, border: '1px solid var(--primary-wine)', cursor: 'pointer' }}>Bulk (50)</button>
                  <button type="button" onClick={() => setStock(100)} style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', borderRadius: 'var(--radius-full)', background: Number(stock) === 100 ? 'var(--primary-wine)' : 'var(--bg-cream)', color: Number(stock) === 100 ? '#fff' : 'var(--primary-wine)', fontWeight: 700, border: '1px solid var(--primary-wine)', cursor: 'pointer' }}>100 Units</button>
                </div>
              </div>

              {/* Image Upload Area */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.3rem' }}>Product Images</label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--primary-wine)', background: 'var(--bg-cream)', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--primary-wine)', fontWeight: 600 }}>
                  <Upload size={16} />
                  <span>Choose Image File(s)</span>
                  <input type="file" accept="image/*" multiple onChange={handleImageFileUpload} style={{ display: 'none' }} />
                </label>
                {imageUrls.length > 0 && (
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                    {imageUrls.map((url, idx) => (
                      <div key={idx} style={{ position: 'relative' }}>
                        <img src={url} alt="Prod" style={{ width: '50px', height: '50px', objectFit: 'contain', objectPosition: 'center', background: 'var(--bg-beige)', padding: '2px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }} />
                        <button type="button" onClick={() => setImageUrls(prev => prev.filter((_, i) => i !== idx))} style={{ position: 'absolute', top: -5, right: -5, background: '#A4161A', color: '#fff', borderRadius: '50%', width: '18px', height: '18px', fontSize: '10px' }}>×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                  <span>Featured ⭐</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={bestSeller} onChange={(e) => setBestSeller(e.target.checked)} />
                  <span>Bestseller 🔥</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={newArrival} onChange={(e) => setNewArrival(e.target.checked)} />
                  <span>New Arrival ✨</span>
                </label>
              </div>

              <button type="submit" className="btn-primary btn-3d" style={{ width: '100%', padding: '0.85rem', fontSize: '1rem', marginTop: '0.5rem' }}>
                <span>{editingProduct ? 'Save Product Changes' : 'Publish Product to Store 🛍️'}</span>
              </button>

            </form>
          </div>
        </div>
      )}

      {/* 4. MODAL: ADD / EDIT CATEGORY */}
      {newCatModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 10010, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ background: '#ffffff', width: '92vw', maxWidth: '420px', borderRadius: 'var(--radius-lg)', padding: '2rem 1.5rem', position: 'relative' }}>
            <button type="button" onClick={() => setNewCatModalOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1rem' }}><X size={22} /></button>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--primary-wine)', fontWeight: 800, marginBottom: '1.25rem' }}>
              {editingCategory ? 'Edit Category Name' : '+ Add New Category'}
            </h3>
            <form onSubmit={editingCategory ? handleUpdateCategorySubmit : handleAddCategorySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>Category Name *</label>
                <input required type="text" placeholder="e.g. Mini Bakery, Kitchenware" value={newCatName} onChange={(e) => setNewCatName(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
              </div>
              <button type="submit" className="btn-primary btn-3d" style={{ padding: '0.85rem', fontSize: '0.95rem' }}>
                <span>{editingCategory ? 'Update Category' : 'Save Category'}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL: ADD / EDIT COUPON CODE */}
      {couponModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 10010, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ background: '#ffffff', width: '92vw', maxWidth: '460px', borderRadius: 'var(--radius-lg)', padding: '2rem 1.5rem', position: 'relative' }}>
            <button type="button" onClick={() => setCouponModalOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1rem' }}><X size={22} /></button>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--primary-wine)', fontWeight: 800, marginBottom: '1.25rem' }}>
              {editingCoupon ? 'Edit Coupon Code' : '+ Add Coupon Code'}
            </h3>
            <form onSubmit={handleCouponFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>Coupon Code *</label>
                <input required type="text" placeholder="e.g. WELCOME10, FESTIVE20" value={coupCode} onChange={(e) => setCoupCode(e.target.value.toUpperCase())} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px', textTransform: 'uppercase' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>Discount Type *</label>
                  <select value={coupType} onChange={(e) => setCoupType(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }}>
                    <option value="PERCENTAGE">Percentage (%)</option>
                    <option value="FLAT_AMOUNT">Flat Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>Discount Value *</label>
                  <input required type="number" value={coupValue} onChange={(e) => setCoupValue(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>Minimum Order Subtotal (₹)</label>
                <input type="number" value={coupMinOrder} onChange={(e) => setCoupMinOrder(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '16px' }} />
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={coupActive} onChange={(e) => setCoupActive(e.target.checked)} />
                <span>Coupon Active (Customers can apply)</span>
              </label>

              <button type="submit" className="btn-primary btn-3d" style={{ padding: '0.85rem', fontSize: '0.95rem' }}>
                <span>{editingCoupon ? 'Update Coupon' : 'Save Coupon Code'}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MOBILE CSS DRAWER STYLES */}
      <style>{`
        @media (max-width: 768px) {
          .admin-sidebar {
            position: fixed !important;
            top: 0;
            left: 0;
            bottom: 0;
            transform: ${mobileSidebarOpen ? 'translateX(0)' : 'translateX(-100%)'};
            z-index: 1000 !important;
          }
          .mobile-hamburger-btn {
            display: flex !important;
          }
          .mobile-close-btn {
            display: block !important;
          }
        }
      `}</style>

    </div>
  );
}
