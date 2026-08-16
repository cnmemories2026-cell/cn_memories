import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, PackageCheck, User } from 'lucide-react';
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
      {/* Announcement Bar */}
      <div style={{
        background: 'var(--primary-wine)',
        color: '#ffffff',
        textAlign: 'center',
        padding: '0.4rem 0.75rem',
        fontSize: '0.8rem',
        fontWeight: '600',
        letterSpacing: '0.03em',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }}>
        ✨ CN Memories | Flat ₹70 Shipping Across India | Pay via Google Pay / UPI ✨
      </div>

      {/* Main Sticky Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(250, 247, 242, 0.92)',
        backdropFilter: 'blur(12px)',
        boxShadow: scrolled ? '0 4px 20px rgba(107, 29, 47, 0.08)' : 'none',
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
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flexShrink: 0 }}
          >
            <img 
              src={logoImg} 
              alt="CN Memories Logo" 
              className="header-logo-img"
              style={{
                height: '42px',
                width: 'auto',
                maxHeight: '42px',
                objectFit: 'contain'
              }} 
            />
            <div>
              <span className="brand-title" style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: '800',
                color: 'var(--primary-wine)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                display: 'block'
              }}>
                CN Memories
              </span>
              <span className="brand-subtitle" style={{
                display: 'block',
                fontFamily: 'var(--font-accent)',
                fontSize: '0.7rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)'
              }}>
                Gifts & Keepsakes Studio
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
              style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.95rem' }}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick('shop')}
              style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.95rem' }}
            >
              Shop All
            </button>
            <button 
              onClick={() => handleNavClick('shop')}
              style={{ fontWeight: 600, color: 'var(--primary-wine)', fontSize: '0.95rem' }}
            >
              Custom Gifts ✨
            </button>
            <button 
              onClick={() => handleNavClick('about')}
              style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.95rem' }}
            >
              About Us
            </button>
            <button 
              onClick={onOpenMyOrders}
              style={{
                fontWeight: 700,
                color: 'var(--primary-wine)',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <PackageCheck size={17} />
              <span>My Orders</span>
            </button>
            <button 
              onClick={onOpenTracking}
              style={{
                fontWeight: 600,
                color: 'var(--text-dark)',
                fontSize: '0.875rem',
                background: 'var(--bg-blush)',
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)'
              }}
            >
              Track Order 📦
            </button>
          </nav>

          {/* Action Icons Bar */}
          <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            
            {/* Search Button */}
            <button 
              onClick={onOpenSearch}
              title="Search Gifts"
              className="action-icon-btn"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(107, 29, 47, 0.05)',
                color: 'var(--primary-wine)'
              }}
            >
              <Search size={18} />
            </button>

            {/* Wishlist Button */}
            <button 
              onClick={onOpenWishlist}
              title="Wishlist"
              className="action-icon-btn"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(107, 29, 47, 0.05)',
                color: 'var(--primary-wine)',
                position: 'relative'
              }}
            >
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  background: 'var(--accent-gold)',
                  color: '#ffffff',
                  fontSize: '0.65rem',
                  fontWeight: '800',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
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
                style={{
                  background: 'var(--bg-blush)',
                  color: 'var(--primary-wine)',
                  padding: '0.35rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  border: '1px solid var(--border-light)'
                }}
              >
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'var(--primary-wine)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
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
                className="action-icon-btn"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(107, 29, 47, 0.05)',
                  color: 'var(--primary-wine)'
                }}
              >
                <User size={18} />
              </button>
            )}

            {/* Cart Bag Button */}
            <button 
              onClick={onOpenCart}
              title="Cart Bag"
              style={{
                background: 'var(--primary-wine)',
                color: '#ffffff',
                padding: '0.45rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.85rem',
                fontWeight: '600',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <ShoppingBag size={18} />
              <span className="cart-text">Bag</span>
              {cartCount > 0 && (
                <span style={{
                  background: '#ffffff',
                  color: 'var(--primary-wine)',
                  fontSize: '0.7rem',
                  fontWeight: '800',
                  padding: '0.05rem 0.4rem',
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
                color: 'var(--primary-wine)'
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
              style={{ textAlign: 'left', fontWeight: '600', fontSize: '1.05rem' }}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick('shop')} 
              style={{ textAlign: 'left', fontWeight: '600', fontSize: '1.05rem' }}
            >
              Shop All Gifts
            </button>
            <button 
              onClick={() => handleNavClick('shop')} 
              style={{ textAlign: 'left', fontWeight: '600', fontSize: '1.05rem', color: 'var(--primary-wine)' }}
            >
              Custom Gifts ✨
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenMyOrders(); }} 
              style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem', color: 'var(--primary-wine)' }}
            >
              My Orders 🛍️
            </button>
            
            {currentCustomer ? (
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenCustomerAccount(); }} 
                style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem', color: 'var(--primary-wine)' }}
              >
                My Account ({currentCustomer.fullName})
              </button>
            ) : (
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenCustomerAuth(); }} 
                style={{ textAlign: 'left', fontWeight: '700', fontSize: '1.05rem', color: 'var(--primary-wine)' }}
              >
                Login / Register
              </button>
            )}

            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenTracking(); }} 
              style={{
                textAlign: 'center',
                fontWeight: '700',
                fontSize: '0.95rem',
                background: 'var(--bg-blush)',
                color: 'var(--primary-wine)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)'
              }}
            >
              Track Your Order 📦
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
            height: 36px !important;
            max-height: 36px !important;
          }
          .brand-title {
            font-size: 1.15rem !important;
          }
          .header-container {
            height: 60px !important;
          }
          .action-icon-btn {
            width: 34px !important;
            height: 34px !important;
          }
          .header-actions {
            gap: 0.35rem !important;
          }
        }
      `}</style>
    </>
  );
}
