import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, Zap, ShieldCheck, Truck, Upload, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ProductDetailModal({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  allProducts,
  onSelectProduct
}) {
  if (!product) return null;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Customization Inputs
  const [customName, setCustomName] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [customPhoto, setCustomPhoto] = useState(null);

  const discountPercent = product.salePrice && product.price > product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCustomPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const currentPersonalization = product.customizationEnabled ? {
    name: customName,
    message: customMessage,
    photo: customPhoto
  } : null;

  const relatedProducts = allProducts.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(6px)',
      zIndex: 180,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      overflowY: 'auto'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '960px',
        maxHeight: '90vh',
        overflowY: 'auto',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        padding: '2.5rem 2rem'
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'var(--bg-cream)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-dark)'
          }}
        >
          <X size={22} />
        </button>

        {/* Product Detail Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2.5rem',
          marginBottom: '3rem'
        }} className="detail-modal-grid">
          
          {/* Left Side: Gallery with Contain Uncropped Rendering */}
          <div>
            <div style={{
              width: '100%',
              paddingTop: '100%',
              position: 'relative',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              background: 'linear-gradient(180deg, #FAF7F2 0%, #F3EDE6 100%)',
              marginBottom: '1rem',
              border: '1px solid var(--border-subtle)'
            }}>
              <img 
                src={product.images[selectedImageIndex] || product.images[0]} 
                alt={product.name}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  objectPosition: 'center',
                  padding: '1rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {/* Gallery Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                      border: selectedImageIndex === idx ? '2px solid var(--primary-wine)' : '1px solid var(--border-subtle)',
                      padding: '2px',
                      background: '#FAF7F2'
                    }}
                  >
                    <img src={img} alt="thumb" style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side: Product Info */}
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.4rem' }}>
              Product Code: <strong>{product.code}</strong>
            </div>

            <h2 style={{ fontSize: '1.85rem', color: 'var(--text-dark)', marginBottom: '0.6rem' }}>
              {product.name}
            </h2>

            {/* Rating & Stock */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.25rem',
              fontSize: '0.875rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#D4AF37', fontWeight: 700 }}>
                <Star size={16} fill="#D4AF37" />
                <span>{product.rating ? product.rating.toFixed(1) : '5.0'}</span>
                <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>({product.reviewCount || 12} customer reviews)</span>
              </div>

              <span style={{
                color: product.stock > 0 ? '#2D6A4F' : '#A4161A',
                fontWeight: 700,
                background: product.stock > 0 ? '#E8F5E9' : '#FFEBEE',
                padding: '0.2rem 0.6rem',
                borderRadius: 'var(--radius-full)'
              }}>
                {product.stock > 0 ? `In Stock (${product.stock} left)` : 'Out of Stock'}
              </span>
            </div>

            {/* Price Box */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '0.8rem',
              marginBottom: '1.5rem',
              padding: '1rem',
              background: 'var(--bg-cream)',
              borderRadius: 'var(--radius-sm)'
            }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-wine)' }}>
                ₹{product.salePrice.toLocaleString('en-IN')}
              </span>
              {product.price > product.salePrice && (
                <>
                  <span style={{ fontSize: '1.1rem', color: 'var(--text-light)', textDecoration: 'line-through' }}>
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="badge-lux badge-wine">Save {discountPercent}%</span>
                </>
              )}
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {product.description}
            </p>

            {/* Personalization Section if Enabled */}
            {product.customizationEnabled && (
              <div style={{
                background: 'var(--bg-blush)',
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1.5rem',
                border: '1px solid var(--border-light)'
              }}>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--primary-wine)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
                  <Sparkles size={16} />
                  <span>Personalize This Gift</span>
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.775rem', fontWeight: 700, marginBottom: '0.25rem' }}>Custom Name / Text:</label>
                    <input 
                      type="text"
                      placeholder="e.g. Rahul & Neha"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.775rem', fontWeight: 700, marginBottom: '0.25rem' }}>Special Date / Short Message:</label>
                    <input 
                      type="text"
                      placeholder="e.g. Happy 1st Anniversary!"
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.775rem', fontWeight: 700, marginBottom: '0.25rem' }}>Upload Photo for Gift:</label>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ fontSize: '0.8rem' }} />
                    {customPhoto && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.4rem', color: '#2D6A4F', fontSize: '0.75rem', fontWeight: 700 }}>
                        <CheckCircle2 size={14} />
                        <span>Photo Uploaded Successfully!</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Quantity Controller & Wishlist */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-full)',
                padding: '0.25rem 0.5rem'
              }}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ padding: '0.2rem 0.6rem', fontWeight: 800 }}>-</button>
                <span style={{ fontWeight: 800, padding: '0 0.75rem' }}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} style={{ padding: '0.2rem 0.6rem', fontWeight: 800 }}>+</button>
              </div>

              <button 
                onClick={() => onToggleWishlist(product)}
                className="btn-secondary"
                style={{ padding: '0.65rem 1rem' }}
              >
                <Heart size={18} fill={isWishlisted ? 'var(--primary-wine)' : 'none'} color={isWishlisted ? 'var(--primary-wine)' : 'var(--text-dark)'} />
                <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Buy Now & Add to Cart */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <button 
                onClick={() => {
                  onAddToCart(product, quantity, currentPersonalization);
                  onClose();
                }}
                className="btn-secondary" 
                style={{ width: '100%', padding: '0.9rem' }}
              >
                <ShoppingBag size={18} />
                <span>Add to Bag</span>
              </button>

              <button 
                onClick={() => {
                  onBuyNow(product, quantity, currentPersonalization);
                  onClose();
                }}
                className="btn-primary" 
                style={{ width: '100%', padding: '0.9rem' }}
              >
                <Zap size={18} />
                <span>Buy Now</span>
              </button>
            </div>

            {/* Specifications Table */}
            {product.specifications && (
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--text-dark)', marginBottom: '0.75rem' }}>Specifications:</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.825rem' }}>
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} style={{ background: 'var(--bg-cream)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
                      <strong style={{ color: 'var(--primary-wine)' }}>{key}:</strong> {val}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* You May Also Like Section */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '2rem' }}>
          <h3 style={{ fontSize: '1.35rem', color: 'var(--primary-wine)', marginBottom: '1.25rem' }}>
            You May Also Like ✨
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {relatedProducts.map((rel) => (
              <div 
                key={rel.id}
                onClick={() => onSelectProduct(rel)}
                style={{
                  background: 'var(--bg-cream)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}
              >
                <img src={rel.images[0]} alt={rel.name} style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-sm)', objectFit: 'contain', background: '#ffffff', padding: '4px' }} />
                <div>
                  <h5 style={{ fontSize: '0.9rem', color: 'var(--text-dark)', marginBottom: '0.2rem' }}>{rel.name}</h5>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-wine)' }}>₹{rel.salePrice}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .detail-modal-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
