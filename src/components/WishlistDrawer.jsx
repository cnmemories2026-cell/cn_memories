import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveWishlist,
  onAddToCart
}) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(4px)',
      zIndex: 150,
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        height: '100%',
        background: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-8px 0 30px rgba(0,0,0,0.15)',
        animation: 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--bg-cream)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Heart size={22} color="var(--primary-wine)" fill="var(--primary-wine)" />
            <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-wine)', marginBottom: 0 }}>
              Your Wishlist ({wishlistProducts.length})
            </h3>
          </div>

          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={24} />
          </button>
        </div>

        {/* Item List */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}>
          {wishlistProducts.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '3rem 1rem',
              color: 'var(--text-muted)'
            }}>
              <Heart size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.3 }} />
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Your Wishlist is Empty</h4>
              <p style={{ fontSize: '0.875rem' }}>Heart items while shopping to save them for later!</p>
            </div>
          ) : (
            wishlistProducts.map((prod) => (
              <div 
                key={prod.id}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid var(--border-subtle)',
                  alignItems: 'center'
                }}
              >
                <img 
                  src={prod.images[0]} 
                  alt={prod.name} 
                  style={{
                    width: '72px',
                    height: '72px',
                    objectFit: 'contain',
                    objectPosition: 'center',
                    padding: '4px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-beige)',
                    border: '1px solid var(--border-subtle)'
                  }}
                />

                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>
                    {prod.name}
                  </h4>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--primary-wine)', marginBottom: '0.5rem' }}>
                    ₹{prod.salePrice.toLocaleString('en-IN')}
                  </div>

                  <button 
                    onClick={() => {
                      onAddToCart(prod);
                      onRemoveWishlist(prod);
                    }}
                    className="btn-secondary"
                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.775rem' }}
                  >
                    <ShoppingBag size={14} />
                    <span>Move to Bag</span>
                  </button>
                </div>

                <button 
                  onClick={() => onRemoveWishlist(prod)}
                  style={{ color: '#A4161A', padding: '0.5rem' }}
                  title="Remove from wishlist"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
