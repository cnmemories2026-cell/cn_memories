import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, PackageCheck, User, Sparkles } from 'lucide-react';
import logoImg from '../../logo.png';

export default function Header({
  cartCount,
  wishlistCount,
  currentCustomer,
  onOpenCustomerAuth,
  onOpenCustomerAccount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenTracking,
  onOpenMyOrders,
  onNavigateSection
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <>
      {/* Luxury Royal Navy & Gold Announcement Bar */}
      <div style={{
        background: 'linear-gradient(90deg, #0F1C3F 0%, #1B2A52 50%, #0F1C3F 100%)',
        color: '#F4D068',
        borderBottom: '1px solid rgba(212, 175, 55, 0.4)',
        textAlign: 'center',
        padding: '0.45rem 0.75rem',
        fontSize: '0.825rem',
        fontWeight: '700',
        letterSpacing: '0.03em',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        boxShadow: '0 2px 10px rgba(15, 28, 63, 0.25)'
      }}>
        🛍️ SS Trendy Mart | Flat ₹70 Shipping Across India | Pay via Google Pay / UPI ✨
      </div>

      {/* Main Sticky Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(250, 248, 245, 0.94)',
        backdropFilter: 'blur(14px)',
        boxShadow: scrolled ? '0 8px 30px rgba(15, 28, 63, 0.12)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-light)' : '1px solid transparent'
      }}>
        <div className="container-lux header-container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px'
        }}>
          
          {/* Brand Logo Image & Name */}
          <div 
            onClick={() => handleNavClick('hero')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', flexShrink: 0 }}
          >
            <img 
              src={logoImg} 
              alt="SS Trendy Mart Logo" 
              className="header-logo-img"
              style={{
                height: '44px',
                width: 'auto',
                maxHeight: '44px',
                objectFit: 'contain',
                transition: 'transform 0.3s ease'
              }} 
            />
            <div>
              <span className="brand-title" style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                fontWeight: '800',
                color: 'var(--primary-navy)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                display: 'block'
              }}>
                SS Trendy Mart
              </span>
              <span className="brand-subtitle" style={{
                display: 'block',
                fontFamily: 'var(--font-accent)',
                fontSize: '0.725rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--accent-gold-dark)',
                marginTop: '2px',
                fontWeight: 700
              }}>
                Luxury Gifts & Collections 👑
              </span>
            </div>
          </div>

          {/* Customer Desktop Navigation */}
          <nav style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem'
          }} className="desktop-nav">
            <button 
              onClick={() => handleNavClick('hero')}
              style={{ fontWeight: 700, color: 'var(--text-dark)', fontSize: '0.95rem' }}
            >
              🏠 Home
            </button>
            <button 
              onClick={() => handleNavClick('shop')}
              style={{ fontWeight: 700, color: 'var(--text-dark)', fontSize: '0.95rem' }}
            >
              🛍️ Shop All
            </button>
            <button 
              onClick={() => handleNavClick('shop')}
              style={{ fontWeight: 700, color: 'var(--accent-gold-dark)', fontSize: '0.95rem' }}
            >
              🎨 Custom Gifts ✨
            </button>
            <button 
              onClick={onOpenMyOrders}
              style={{
                fontWeight: 700,
                color: 'var(--primary-navy)',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <PackageCheck size={17} color="var(--accent-gold)" />
              <span>📦 My Orders</span>
            </button>
            <button 
              onClick={onOpenTracking}
              style={{
                fontWeight: 700,
                color: 'var(--primary-navy)',
                fontSize: '0.875rem',
                background: '#EBF2FA',
                padding: '0.4rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--accent-gold)'
              }}
            >
              Track Order 🚚
            </button>
          </nav>

          {/* Action Icons Bar */}
          <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
            
            {/* Search Button */}
            <button 
              onClick={onOpenSearch}
              title="Search Gifts"
              className="action-icon-btn btn-3d"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(15, 28, 63, 0.08)',
                color: 'var(--primary-navy)',
                border: '1px solid var(--border-light)'
              }}
            >
              <Search size={19} />
            </button>

            {/* Wishlist Button */}
            <button 
              onClick={onOpenWishlist}
              title="Wishlist"
              className="action-icon-btn btn-3d"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(15, 28, 63, 0.08)',
                color: 'var(--primary-navy)',
                position: 'relative',
                border: '1px solid var(--border-light)'
              }}
            >
              <Heart size={19} />
              {wishlistCount > 0 && (
                <span className="badge-pulse" style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  background: 'var(--accent-gold)',
                  color: 'var(--primary-navy-dark)',
                  fontSize: '0.65rem',
                  fontWeight: '800',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
                }}>
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Customer Account Button */}
            {currentCustomer ? (
              <button 
                onClick={onOpenCustomerAccount}
                title="My Account"
                className="btn-3d"
                style={{
                  background: '#EBF2FA',
                  color: 'var(--primary-navy)',
                  padding: '0.4rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  border: '1px solid var(--accent-gold)'
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'var(--primary-navy)',
                  color: 'var(--accent-gold-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 800
                }}>
                  {currentCustomer.fullName ? currentCustomer.fullName.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="cart-text">{currentCustomer.fullName.split(' ')[0]}</span>
              </button>
            ) : (
              <button 
                onClick={onOpenCustomerAuth}
                title="Customer Login / Register"
                className="action-icon-btn btn-3d"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(15, 28, 63, 0.08)',
                  color: 'var(--primary-navy)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <User size={19} />
              </button>
            )}

            {/* Cart Bag Button */}
            <button 
              id="header-cart-btn"
              onClick={onOpenCart}
              title="Shopping Cart Bag"
              className="btn-3d"
              style={{
                background: 'linear-gradient(135deg, var(--primary-navy) 0%, var(--primary-navy-dark) 100%)',
                color: 'var(--accent-gold-light)',
                border: '1px solid var(--accent-gold)',
                padding: '0.5rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.875rem',
                fontWeight: '700',
                boxShadow: '0 4px 12px rgba(15, 28, 63, 0.25)'
              }}
            >
              <ShoppingBag size={19} />
              <span className="cart-text">Cart</span>
              {cartCount > 0 && (
                <span className="badge-pulse" style={{
                  background: 'var(--accent-gold)',
                  color: 'var(--primary-navy-dark)',
                  fontSize: '0.725rem',
                  fontWeight: '800',
                  padding: '0.1rem 0.45rem',
                  borderRadius: 'var(--radius-full)'
                }}>
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
              style={{
                width: '38px',
                height: '38px',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary-navy)'
              }}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <div style={{
            background: 'var(--bg-cream)',
            borderBottom: '1px solid var(--border-light)',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
          }}>
            <button 
              onClick={() => handleNavClick('hero')} 
              style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem' }}
            >
              🏠 Home
            </button>
            <button 
              onClick={() => handleNavClick('shop')} 
              style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem' }}
            >
              🛍️ Shop All Gifts
            </button>
            <button 
              onClick={() => handleNavClick('shop')} 
              style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem', color: 'var(--accent-gold-dark)' }}
            >
              🎨 Custom Gifts ✨
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenMyOrders(); }} 
              style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem', color: 'var(--primary-navy)' }}
            >
              📦 My Orders 🛍️
            </button>
            
            {currentCustomer ? (
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenCustomerAccount(); }} 
                style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem', color: 'var(--primary-navy)' }}
              >
                👤 My Account ({currentCustomer.fullName})
              </button>
            ) : (
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenCustomerAuth(); }} 
                style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem', color: 'var(--primary-navy)' }}
              >
                🔐 Login / Register
              </button>
            )}

            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenTracking(); }} 
              style={{
                textAlign: 'center',
                fontWeight: '700',
                fontSize: '0.95rem',
                background: '#EBF2FA',
                color: 'var(--primary-navy)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--accent-gold)'
              }}
            >
              Track Your Order 🚚
            </button>
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
          .cart-text {
            display: none !important;
          }
          .brand-subtitle {
            display: none !important;
          }
          .header-logo-img {
            height: 38px !important;
            max-height: 38px !important;
          }
          .brand-title {
            font-size: 1.2rem !important;
          }
          .header-container {
            height: 60px !important;
          }
          .action-icon-btn {
            width: 36px !important;
            height: 36px !important;
          }
          .header-actions {
            gap: 0.35rem !important;
          }
        }
      `}</style>
    </>
  );
}
