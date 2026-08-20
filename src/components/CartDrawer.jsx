import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Tag, Plus, Minus, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  shippingFee = 70,
  currentCustomer,
  onRequireCustomerAuth,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [validating, setValidating] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.salePrice * item.quantity), 0);
  const total = Math.max(0, subtotal + shippingFee - discount);

  // Check out-of-stock items in cart
  const hasOutOfStockItem = cartItems.some(item => item.product.stock <= 0);

  const handleApplyPromo = async (e) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    const codeClean = promoCode.trim().toUpperCase();
    if (!codeClean) {
      setPromoError('Please enter a coupon code.');
      return;
    }

    setValidating(true);

    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: codeClean, subtotal })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setAppliedCoupon(data.coupon);
        setDiscount(data.coupon.discountAmount);
        setPromoSuccess(`Coupon '${data.coupon.code}' applied! (-₹${data.coupon.discountAmount})`);
        setValidating(false);
        return;
      } else if (data.message) {
        setPromoError(data.message);
        setValidating(false);
        return;
      }
    } catch (err) {}

    setValidating(false);

    // Client-side Fallback Validation
    if (codeClean === 'WELCOME10') {
      const discAmt = Math.round(subtotal * 0.10);
      setAppliedCoupon({ code: 'WELCOME10', discountAmount: discAmt });
      setDiscount(discAmt);
      setPromoSuccess(`Coupon 'WELCOME10' applied! 10% OFF (-₹${discAmt})`);
    } else if (codeClean === 'CNMEMORIES') {
      if (subtotal < 499) {
        setPromoError('Minimum order of ₹499 required for CNMEMORIES.');
      } else {
        const discAmt = Math.min(100, subtotal);
        setAppliedCoupon({ code: 'CNMEMORIES', discountAmount: discAmt });
        setDiscount(discAmt);
        setPromoSuccess(`Coupon 'CNMEMORIES' applied! Flat ₹100 OFF (-₹${discAmt})`);
      }
    } else if (codeClean === 'FESTIVE20') {
      const discAmt = Math.round(subtotal * 0.20);
      setAppliedCoupon({ code: 'FESTIVE20', discountAmount: discAmt });
      setDiscount(discAmt);
      setPromoSuccess(`Coupon 'FESTIVE20' applied! 20% OFF (-₹${discAmt})`);
    } else {
      setPromoError('Invalid or expired coupon code.');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscount(0);
    setPromoCode('');
    setPromoSuccess('');
    setPromoError('');
  };

  const handleCheckoutClick = () => {
    if (hasOutOfStockItem) return;
    const totals = { 
      subtotal, 
      deliveryFee: shippingFee, 
      discount, 
      couponCode: appliedCoupon ? appliedCoupon.code : null,
      total 
    };
    
    // REQUIRE CUSTOMER LOGIN ONLY BEFORE ORDER PLACEMENT
    if (!currentCustomer) {
      onRequireCustomerAuth(totals);
    } else {
      onProceedToCheckout(totals);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.65)',
      backdropFilter: 'blur(5px)',
      zIndex: 150,
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '460px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0',
        animation: 'slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--bg-cream)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <ShoppingBag size={22} color="var(--primary-wine)" />
            <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-wine)', marginBottom: 0 }}>
              Shopping Bag ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})
            </h3>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={24} />
          </button>
        </div>

        {/* Cart Content Body */}
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '1.5rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '1rem',
                opacity: 0.5
              }}>
                🛍️
              </div>
              <h4 style={{ color: 'var(--primary-wine)', marginBottom: '0.5rem', fontSize: '1.2rem' }}>
                Your Shopping Bag is Empty
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Explore our luxury gift collections to add thoughtful presents for your loved ones.
              </p>
              <button onClick={onClose} className="btn-primary">
                Explore Gifts
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {cartItems.map((item, index) => (
                <div key={index} style={{
                  display: 'flex',
                  gap: '1rem',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid var(--border-subtle)'
                }}>
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name} 
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: 'var(--radius-sm)',
                      objectFit: 'contain',
                      objectPosition: 'center',
                      background: 'var(--bg-beige)',
                      padding: '4px',
                      border: '1px solid var(--border-subtle)'
                    }}
                  />

                  <div style={{ flexGrow: 1 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '0.25rem'
                    }}>
                      <h4 style={{ fontSize: '0.95rem', color: 'var(--text-dark)', marginBottom: 0, paddingRight: '0.5rem' }}>
                        {item.product.name}
                      </h4>
                      <button 
                        onClick={() => onRemoveItem(item.product.id, item.personalization)}
                        style={{ color: 'var(--text-muted)', padding: '0.2rem' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {item.personalization && (
                      <div style={{
                        fontSize: '0.75rem',
                        color: 'var(--primary-wine)',
                        background: 'var(--bg-blush)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        marginBottom: '0.5rem',
                        display: 'inline-block'
                      }}>
                        Personalized: "{item.personalization.name || item.personalization.text}"
                      </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-full)',
                        padding: '0.15rem 0.5rem'
                      }}>
                        <button onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1, item.personalization)}>
                          <Minus size={14} />
                        </button>
                        <span style={{ padding: '0 0.6rem', fontSize: '0.85rem', fontWeight: '700' }}>
                          {item.quantity}
                        </span>
                        <button onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1, item.personalization)}>
                          <Plus size={14} />
                        </button>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontWeight: '800', color: 'var(--primary-wine)', fontSize: '1rem' }}>
                          ₹{(item.product.salePrice * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {item.product.stock <= 0 && (
                      <div style={{ color: '#A4161A', fontSize: '0.75rem', fontWeight: 700, marginTop: '0.25rem' }}>
                        Out of Stock
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Coupon Code Form */}
              <div style={{ marginTop: '0.5rem', background: 'var(--bg-cream)', padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                {appliedCoupon ? (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#2D6A4F', fontWeight: 700, fontSize: '0.85rem' }}>
                      <CheckCircle2 size={16} />
                      <span>Coupon '{appliedCoupon.code}' Applied (-₹{discount})</span>
                    </div>
                    <button onClick={handleRemoveCoupon} style={{ color: '#A4161A', fontSize: '0.775rem', fontWeight: 700 }}>
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <div style={{ position: 'relative', flexGrow: 1 }}>
                        <Tag size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input 
                          type="text" 
                          placeholder="Enter Coupon Code (e.g. WELCOME10)"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          style={{
                            width: '100%',
                            padding: '0.6rem 0.75rem 0.6rem 2.2rem',
                            fontSize: '0.85rem',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-subtle)',
                            background: '#ffffff',
                            textTransform: 'uppercase'
                          }}
                        />
                      </div>
                      <button type="submit" className="btn-secondary" disabled={validating} style={{ padding: '0.6rem 1rem', fontSize: '0.825rem' }}>
                        {validating ? 'Checking...' : 'Apply'}
                      </button>
                    </div>
                    {promoError && <div style={{ color: '#A4161A', fontSize: '0.75rem', marginTop: '0.35rem', fontWeight: 600 }}>{promoError}</div>}
                    {promoSuccess && <div style={{ color: '#2D6A4F', fontSize: '0.75rem', marginTop: '0.35rem', fontWeight: 600 }}>{promoSuccess}</div>}
                  </form>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '1.5rem',
            background: 'var(--bg-cream)',
            borderTop: '1px solid var(--border-subtle)'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Fixed Shipping Fee</span>
                <span>₹{shippingFee}</span>
              </div>

              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2D6A4F', fontWeight: 700 }}>
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>-₹{discount}</span>
                </div>
              )}

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.2rem',
                fontWeight: '800',
                color: 'var(--primary-wine)',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '0.5rem',
                marginTop: '0.25rem'
              }}>
                <span>Grand Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {hasOutOfStockItem && (
              <div style={{
                background: '#FFEBEE',
                color: '#A4161A',
                padding: '0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                fontWeight: 700,
                marginBottom: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
                <AlertCircle size={16} />
                <span>Remove out-of-stock items before checkout.</span>
              </div>
            )}

            <button 
              onClick={handleCheckoutClick}
              className="btn-primary"
              disabled={hasOutOfStockItem}
              style={{ width: '100%', padding: '0.9rem', fontSize: '1rem' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              marginTop: '0.85rem',
              fontSize: '0.775rem',
              color: 'var(--text-muted)'
            }}>
              <ShieldCheck size={16} color="var(--primary-wine)" />
              <span>Google Pay / UPI Verified Checkout</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
