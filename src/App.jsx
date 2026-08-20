import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBenefits from './components/TrustBenefits';
import ShopSection from './components/ShopSection';
import SpecialOffer from './components/SpecialOffer';
import BestSellers from './components/BestSellers';
import PersonalizedGifts from './components/PersonalizedGifts';
import CustomerReviews from './components/CustomerReviews';
import Footer from './components/Footer';

// Modals & Overlays
import ProductDetailModal from './components/ProductDetailModal';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderConfirmationModal from './components/OrderConfirmationModal';
import OrderTrackingModal from './components/OrderTrackingModal';
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboard from './components/AdminDashboard';
import CustomerMyOrdersModal from './components/CustomerMyOrdersModal';
import CustomerAuthModal from './components/CustomerAuthModal';
import CustomerAccountModal from './components/CustomerAccountModal';
import { CheckCircle2, ArrowUp } from 'lucide-react';

// Empty initial products seed as requested by user
const initialSeedProducts = [];

const initialSeedReviews = [
  {
    id: "rev-1",
    customerName: "Ananya Roy",
    rating: 5,
    review: "The Preserved Rose Dome exceeded my expectations! The light glow is so magical.",
    productName: "Golden Hour Preserved Rose Dome",
    date: "10 Aug 2026",
    published: true,
    createdAt: "2026-08-10T10:00:00.000Z"
  },
  {
    id: "rev-2",
    customerName: "Rohan Verma",
    rating: 5,
    review: "Bought the personalized memory frame for our anniversary. High quality craftsmanship and fast delivery!",
    productName: "Custom Memory Frame with LED Glow",
    date: "12 Aug 2026",
    published: true,
    createdAt: "2026-08-12T14:30:00.000Z"
  },
  {
    id: "rev-3",
    customerName: "Priya Sharma",
    rating: 5,
    review: "Beautiful packaging and genuine leather engraved keychain! Highly recommended.",
    productName: "Personalized Engraved Leather Keychain",
    date: "15 Aug 2026",
    published: true,
    createdAt: "2026-08-15T09:15:00.000Z"
  }
];

export default function App() {
  const [settings, setSettings] = useState({
    shippingFee: 70,
    upiId: "thinshan13-2@oksbi",
    upiPhone: "8825935121"
  });

  const [products, setProducts] = useState(initialSeedProducts);
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState(initialSeedReviews);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('cnmemories_cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem('cnmemories_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Customer Authentication State
  const [currentCustomer, setCurrentCustomer] = useState(() => {
    try {
      const saved = localStorage.getItem('cnmemories_customer_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [customerAuthOpen, setCustomerAuthOpen] = useState(false);
  const [customerAccountOpen, setCustomerAccountOpen] = useState(false);
  const [isCheckoutTriggered, setIsCheckoutTriggered] = useState(false);
  const [pendingCheckoutTotals, setPendingCheckoutTotals] = useState(null);

  // Modal States
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutTotals, setCheckoutTotals] = useState({ subtotal: 0, deliveryFee: 70, discount: 0, total: 70 });
  const [completedOrder, setCompletedOrder] = useState(null);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [myOrdersOpen, setMyOrdersOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Admin Auth & Portal State
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [adminToken, setAdminToken] = useState(() => {
    try { return localStorage.getItem('cnmemories_admin_token') || null; } catch { return null; }
  });

  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  // Scroll Listener & Manual Scroll Restoration for Home Navigation
  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const handleWindowScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleWindowScroll);
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, []);

  // Trigger Admin Auth Modal
  const handleOpenAdminAuth = () => {
    if (adminToken) {
      setAdminDashboardOpen(true);
    } else {
      setAdminLoginOpen(true);
    }
  };

  // Dedicated Route /admin and #admin detector
  useEffect(() => {
    const handleUrlRouteCheck = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/admin' || hash === '#admin' || hash === '#/admin' || path === '/admin/dashboard' || hash === '#admin/dashboard') {
        if (adminToken) {
          setAdminDashboardOpen(true);
          setAdminLoginOpen(false);
        } else {
          setAdminLoginOpen(true);
          setAdminDashboardOpen(false);
        }
      }
    };
    handleUrlRouteCheck();
    window.addEventListener('popstate', handleUrlRouteCheck);
    window.addEventListener('hashchange', handleUrlRouteCheck);
    return () => {
      window.removeEventListener('popstate', handleUrlRouteCheck);
      window.removeEventListener('hashchange', handleUrlRouteCheck);
    };
  }, [adminToken]);

  // Initial data fetch from Express API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const setRes = await fetch('/api/settings');
        if (setRes.ok) {
          const s = await setRes.json();
          if (s) setSettings(s);
        }

        const prodRes = await fetch('/api/products');
        if (prodRes.ok) {
          const prods = await prodRes.json();
          setProducts(prods || []);
        }

        const ordRes = await fetch('/api/orders');
        if (ordRes.ok) {
          const ords = await ordRes.json();
          if (ords) setOrders(ords);
        }

        const revRes = await fetch('/api/reviews');
        if (revRes.ok) {
          const revs = await revRes.json();
          if (revs && revs.length) setReviews(revs);
        }
      } catch (err) {
        console.log("Local persistence mode active.");
      }
    };
    fetchData();
  }, []);

  // Fetch Authenticated Customer Orders
  useEffect(() => {
    const fetchCustomerOrders = async () => {
      if (!currentCustomer) return;
      const token = localStorage.getItem('cnmemories_customer_token');
      if (!token) return;

      try {
        const res = await fetch('/api/customer/my-orders', {
          headers: { 'Authorization': token }
        });
        if (res.ok) {
          const custOrds = await res.json();
          if (custOrds) {
            setOrders(prev => {
              const combined = [...custOrds];
              prev.forEach(p => {
                if (!combined.find(c => c.orderId === p.orderId)) combined.push(p);
              });
              return combined;
            });
          }
        }
      } catch (err) {}
    };
    fetchCustomerOrders();
  }, [currentCustomer]);

  // Save Cart & Wishlist & Customer persistence
  useEffect(() => {
    try { localStorage.setItem('cnmemories_cart', JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem('cnmemories_wishlist', JSON.stringify(wishlistIds)); } catch {}
  }, [wishlistIds]);

  useEffect(() => {
    try {
      if (currentCustomer) localStorage.setItem('cnmemories_customer_user', JSON.stringify(currentCustomer));
      else localStorage.removeItem('cnmemories_customer_user');
    } catch {}
  }, [currentCustomer]);

  const handleToggleWishlist = (product) => {
    setWishlistIds(prev => 
      prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id]
    );
  };

  const handleAddToCart = (product, quantity = 1, personalization = null) => {
    if (product.stock <= 0) return;
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && JSON.stringify(item.personalization) === JSON.stringify(personalization));
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, personalization }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId, newQty, personalization) => {
    if (newQty <= 0) {
      handleRemoveCartItem(productId, personalization);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && JSON.stringify(item.personalization) === JSON.stringify(personalization)) {
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemoveCartItem = (productId, personalization) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && JSON.stringify(item.personalization) === JSON.stringify(personalization))));
  };

  const handleBuyNow = (product, quantity = 1, personalization = null) => {
    if (product.stock <= 0) return;
    handleAddToCart(product, quantity, personalization);
    const sub = product.salePrice * quantity;
    const ship = settings.shippingFee;
    const totals = { subtotal: sub, deliveryFee: ship, discount: 0, total: sub + ship };
    
    if (!currentCustomer) {
      handleRequireCustomerAuth(totals);
    } else {
      setCheckoutTotals(totals);
      setCartOpen(false);
      setCheckoutOpen(true);
    }
  };

  const handleNavigateSection = (sectionId) => {
    if (!sectionId || sectionId === 'hero' || sectionId === 'top' || sectionId === 'home') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const navbarHeight = 70;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarHeight;
      window.scrollTo({ top: offsetPosition, left: 0, behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  };

  const handleRequireCustomerAuth = (totals) => {
    setPendingCheckoutTotals(totals);
    setIsCheckoutTriggered(true);
    setCartOpen(false);
    setCustomerAuthOpen(true);
  };

  const handleCustomerAuthSuccess = (customerData, token) => {
    setCurrentCustomer(customerData);
    try {
      localStorage.setItem('cnmemories_customer_token', token);
      localStorage.setItem('cnmemories_customer_user', JSON.stringify(customerData));
    } catch {}

    setCustomerAuthOpen(false);
    triggerToast(`Welcome, ${customerData.fullName.split(' ')[0]} 👋`);

    if (isCheckoutTriggered && pendingCheckoutTotals) {
      setCheckoutTotals(pendingCheckoutTotals);
      setCheckoutOpen(true);
      setIsCheckoutTriggered(false);
      setPendingCheckoutTotals(null);
    }
  };

  const handleCustomerLogout = async () => {
    try {
      const token = localStorage.getItem('cnmemories_customer_token');
      await fetch('/api/customer/logout', {
        method: 'POST',
        headers: { 'Authorization': token || '' }
      });
    } catch {}

    setCurrentCustomer(null);
    try {
      localStorage.removeItem('cnmemories_customer_user');
      localStorage.removeItem('cnmemories_customer_token');
    } catch {}

    setCustomerAccountOpen(false);
    triggerToast("You have been logged out.");
  };

  // REAL PRODUCT DELETION SYNC
  const handleDeleteProduct = async (prodId) => {
    try {
      await fetch(`/api/products/${prodId}`, { method: 'DELETE' });
    } catch {}

    setProducts(prev => prev.filter(p => p.id !== prodId));
    setCart(prev => prev.filter(item => item.product.id !== prodId));
    setWishlistIds(prev => prev.filter(id => id !== prodId));

    if (selectedProduct && selectedProduct.id === prodId) setSelectedProduct(null);
    if (quickViewProduct && quickViewProduct.id === prodId) setQuickViewProduct(null);
  };

  const handleAddProduct = async (newProd) => {
    setProducts(prev => [newProd, ...prev]);
    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProd)
      });
    } catch {}
  };

  const handleUpdateProduct = async (updatedProd) => {
    setProducts(prev => prev.map(p => p.id === updatedProd.id ? updatedProd : p));
    try {
      await fetch(`/api/products/${updatedProd.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProd)
      });
    } catch {}
  };

  // Manual Payment Verification Handler
  const handleVerifyPayment = async (orderId, newStatus, note = '') => {
    setOrders(prev => prev.map(o => {
      if (o.orderId === orderId) {
        return {
          ...o,
          paymentStatus: newStatus,
          orderStatus: newStatus === 'Payment Verified' ? 'Payment Verified' : o.orderStatus,
          rejectionNote: note
        };
      }
      return o;
    }));

    try {
      await fetch(`/api/orders/${orderId}/verify-payment`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, note })
      });
    } catch {}
  };

  const handleUpdateOrderStatus = async (orderId, newStatus, trackingId = undefined, courierName = undefined, trackingUrl = undefined) => {
    setOrders(prev => prev.map(o => o.orderId === orderId ? { 
      ...o, 
      orderStatus: newStatus, 
      trackingId: trackingId !== undefined ? trackingId : o.trackingId,
      courierName: courierName !== undefined ? courierName : o.courierName,
      trackingUrl: trackingUrl !== undefined ? trackingUrl : o.trackingUrl
    } : o));
    
    try {
      await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, trackingId, courierName, trackingUrl })
      });
    } catch {}
  };

  // Review Handlers (Auto-Publish & Admin Toggle)
  const handleAddReview = (newRevObj) => {
    setReviews(prev => [newRevObj, ...prev]);
    triggerToast("Thank you for your review! ❤️");
  };

  const handleToggleReviewVisibility = async (revId, publishedVal) => {
    setReviews(prev => prev.map(r => r.id === revId ? { ...r, published: publishedVal } : r));
    try {
      await fetch(`/api/reviews/${revId}/visibility`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: publishedVal })
      });
    } catch {}
  };

  const handleDeleteReview = async (revId) => {
    setReviews(prev => prev.filter(r => r.id !== revId));
    try {
      await fetch(`/api/reviews/${revId}`, { method: 'DELETE' });
    } catch {}
  };

  const handleAdminLoginSuccess = (token) => {
    setAdminToken(token);
    try { localStorage.setItem('cnmemories_admin_token', token); } catch {}
    setAdminLoginOpen(false);
    setAdminDashboardOpen(true);
    triggerToast("Welcome back, Admin 👋");
  };

  const handleAdminLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { 'Authorization': adminToken || '' }
      });
    } catch {}

    setAdminToken(null);
    try { localStorage.removeItem('cnmemories_admin_token'); } catch {}
    setAdminDashboardOpen(false);
    setAdminLoginOpen(true);
    if (window.location.hash.includes('admin')) window.location.hash = '#admin';
  };

  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));
  const totalCartItemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'var(--primary-orange)',
          color: '#ffffff',
          padding: '0.85rem 1.5rem',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 300,
          fontWeight: 700,
          fontSize: '0.95rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem'
        }}>
          <CheckCircle2 size={20} color="var(--accent-rose)" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Customer Header Navigation */}
      <Header
        cartCount={totalCartItemCount}
        wishlistCount={wishlistIds.length}
        currentCustomer={currentCustomer}
        onOpenCustomerAuth={() => {
          setIsCheckoutTriggered(false);
          setCustomerAuthOpen(true);
        }}
        onOpenCustomerAccount={() => setCustomerAccountOpen(true)}
        onOpenAdminAuth={handleOpenAdminAuth}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenSearch={() => handleNavigateSection('shop')}
        onOpenMyOrders={() => {
          if (currentCustomer) setCustomerAccountOpen(true);
          else {
            setIsCheckoutTriggered(false);
            setCustomerAuthOpen(true);
          }
        }}
        onOpenTracking={() => {
          if (currentCustomer) setCustomerAccountOpen(true);
          else setTrackingOpen(true);
        }}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Customer View */}
      <main style={{ flexGrow: 1 }}>
        <Hero
          onShopClick={() => handleNavigateSection('shop')}
          onExploreClick={() => handleNavigateSection('shop')}
        />

        <TrustBenefits />

        <ShopSection
          products={products}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(prod) => setQuickViewProduct(prod)}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <SpecialOffer onShopNow={() => handleNavigateSection('shop')} />

        <BestSellers
          products={products}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(prod) => setQuickViewProduct(prod)}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />

        <PersonalizedGifts onShopCustom={() => handleNavigateSection('shop')} />

        <CustomerReviews
          reviews={reviews}
          onAddReview={handleAddReview}
          currentCustomer={currentCustomer}
          onOpenCustomerAuth={() => {
            setIsCheckoutTriggered(false);
            setCustomerAuthOpen(true);
          }}
          products={products}
        />
      </main>

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenTracking={() => {
          if (currentCustomer) setCustomerAccountOpen(true);
          else setTrackingOpen(true);
        }}
        onOpenAdminAuth={handleOpenAdminAuth}
      />

      {/* FLOATING BACK-TO-TOP BUTTON */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Scroll to Homepage Top"
          className="btn-3d celebrate-pop"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary-orange) 0%, var(--primary-orange-dark) 100%)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(107, 29, 47, 0.3)',
            zIndex: 140,
            border: '2px solid rgba(255, 255, 255, 0.3)'
          }}
        >
          <ArrowUp size={22} />
        </button>
      )}

      {/* CUSTOMER MODALS & DRAWERS */}
      
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        shippingFee={settings.shippingFee}
        currentCustomer={currentCustomer}
        onRequireCustomerAuth={handleRequireCustomerAuth}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={(totals) => {
          setCheckoutTotals(totals);
          setCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onViewFullDetails={(prod) => setSelectedProduct(prod)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        allProducts={products}
        onSelectProduct={(prod) => setSelectedProduct(prod)}
      />

      <CustomerAuthModal
        isOpen={customerAuthOpen}
        onClose={() => {
          setCustomerAuthOpen(false);
          setIsCheckoutTriggered(false);
        }}
        onAuthSuccess={handleCustomerAuthSuccess}
        isCheckoutTriggered={isCheckoutTriggered}
      />

      <CustomerAccountModal
        isOpen={customerAccountOpen}
        onClose={() => setCustomerAccountOpen(false)}
        customer={currentCustomer}
        onLogout={handleCustomerLogout}
        orders={orders}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cart}
        totals={checkoutTotals}
        shippingFee={settings.shippingFee}
        upiId={settings.upiId}
        upiPhone={settings.upiPhone}
        onOrderComplete={(newOrder) => {
          setCheckoutOpen(false);
          setCart([]);
          setOrders(prev => [newOrder, ...prev]);
          setCompletedOrder(newOrder);
        }}
      />

      <OrderConfirmationModal
        order={completedOrder}
        onClose={() => setCompletedOrder(null)}
        onOpenTracking={() => {
          setCustomerAccountOpen(true);
        }}
      />

      <OrderTrackingModal
        isOpen={trackingOpen}
        onClose={() => setTrackingOpen(false)}
        currentCustomer={currentCustomer}
        onOpenCustomerAuth={() => {
          setIsCheckoutTriggered(false);
          setCustomerAuthOpen(true);
        }}
        onOpenCustomerAccount={() => setCustomerAccountOpen(true)}
      />

      <CustomerMyOrdersModal
        isOpen={myOrdersOpen}
        onClose={() => setMyOrdersOpen(false)}
        allOrders={orders}
      />

      {/* DEDICATED ADMIN LOGIN MODAL (/admin OR #admin) */}
      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => {
          setAdminLoginOpen(false);
          if (window.location.hash.includes('admin')) window.location.hash = '';
        }}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      {/* EXECUTIVE ADMIN DASHBOARD */}
      <AdminDashboard
        isOpen={adminDashboardOpen}
        onClose={() => {
          setAdminDashboardOpen(false);
          if (window.location.hash.includes('admin')) window.location.hash = '';
        }}
        onLogout={handleAdminLogout}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        orders={orders}
        onVerifyPayment={handleVerifyPayment}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        reviews={reviews}
        onToggleReviewVisibility={handleToggleReviewVisibility}
        onDeleteReview={handleDeleteReview}
        settings={settings}
        onUpdateSettings={(newSettings) => setSettings(newSettings)}
      />

    </div>
  );
}
