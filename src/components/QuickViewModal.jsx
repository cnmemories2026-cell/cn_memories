import React, { useState } from 'react';
import { X, Star, ShoppingBag, Zap, Eye } from 'lucide-react';

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onViewFullDetails
}) {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.65)',
      backdropFilter: 'blur(4px)',
      zIndex: 170,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '680px',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        padding: '2rem',
        overflow: 'hidden'
      }}>
        
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            color: 'var(--text-muted)'
          }}
        >
          <X size={22} />
        </button>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.75rem',
          alignItems: 'center'
        }} className="quick-view-grid">
          
          {/* Image Box with 100% Uncropped Contain Rendering */}
          <div style={{
            width: '100%',
            paddingTop: '100%',
            position: 'relative',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            background: 'linear-gradient(180deg, #FAF7F2 0%, #F3EDE6 100%)',
            border: '1px solid var(--border-subtle)'
          }}>
            <img 
              src={product.images[0]} 
              alt={product.name}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center',
                padding: '0.75rem',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <span className="badge-lux badge-blush" style={{ marginBottom: '0.4rem' }}>
              Quick Preview
            </span>

            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-dark)', marginBottom: '0.4rem' }}>
              {product.name}
            </h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#D4AF37', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.8rem' }}>
              <Star size={15} fill="#D4AF37" />
              <span>{product.rating ? product.rating.toFixed(1) : '5.0'}</span>
              <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>({product.reviewCount || 12} reviews)</span>
            </div>

            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-wine)', marginBottom: '0.8rem' }}>
              ₹{product.salePrice.toLocaleString('en-IN')}
              {product.price > product.salePrice && (
                <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', textDecoration: 'line-through', marginLeft: '0.5rem' }}>
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
              {product.description}
            </p>

            {/* Quantity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>Qty:</span>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-full)' }}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ padding: '0.2rem 0.6rem', fontWeight: 800 }}>-</button>
                <span style={{ padding: '0 0.5rem', fontWeight: 800 }}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} style={{ padding: '0.2rem 0.6rem', fontWeight: 800 }}>+</button>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button 
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  className="btn-secondary" 
                  style={{ padding: '0.65rem', fontSize: '0.825rem' }}
                >
                  <ShoppingBag size={15} />
                  <span>Add to Bag</span>
                </button>

                <button 
                  onClick={() => {
                    onBuyNow(product, quantity);
                    onClose();
                  }}
                  className="btn-primary" 
                  style={{ padding: '0.65rem', fontSize: '0.825rem' }}
                >
                  <Zap size={15} />
                  <span>Buy Now</span>
                </button>
              </div>

              <button 
                onClick={() => {
                  onClose();
                  onViewFullDetails(product);
                }}
                className="btn-outline" 
                style={{ width: '100%', padding: '0.65rem', fontSize: '0.825rem' }}
              >
                <Eye size={15} />
                <span>View Full Details & Personalize</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 640px) {
          .quick-view-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
