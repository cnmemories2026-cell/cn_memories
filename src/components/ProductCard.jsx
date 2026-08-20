import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Zap, Star, Sparkles } from 'lucide-react';

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
  onAddToCart,
  onBuyNow
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const discountPercent = product.salePrice && product.price > product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  const currentImage = isHovered && product.images && product.images[1] 
    ? product.images[1] 
    : (product.images ? product.images[0] : '');

  const handleAddClick = (e) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  return (
    <div className="perspective-container" style={{ height: '100%' }}>
      <div 
        className="glass-card card-3d"
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'hidden',
          position: 'relative',
          borderRadius: 'var(--radius-md)',
          background: '#ffffff'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Added to Cart Floating Toast Notification */}
        {addedToast && (
          <div className="celebrate-pop" style={{
            position: 'absolute',
            top: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--primary-wine)',
            color: '#ffffff',
            padding: '0.4rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.775rem',
            fontWeight: 800,
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            boxShadow: '0 8px 20px rgba(107, 29, 47, 0.3)'
          }}>
            <Sparkles size={14} color="var(--accent-gold)" />
            <span>✨ Added to Cart!</span>
          </div>
        )}

        {/* Product Image Container with 100% Uncropped Contain Rendering */}
        <div 
          style={{
            position: 'relative',
            width: '100%',
            paddingTop: '100%', // 1:1 Responsive Aspect Ratio
            background: 'linear-gradient(180deg, #FAF7F2 0%, #F3EDE6 100%)',
            cursor: 'pointer',
            overflow: 'hidden'
          }}
          onClick={() => onSelectProduct(product)}
        >
          <img 
            src={currentImage} 
            alt={product.name}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              padding: '0.75rem',
              boxSizing: 'border-box',
              transition: 'transform 0.4s ease',
              transform: isHovered ? 'scale(1.06)' : 'scale(1)'
            }}
          />

          {/* Badges Overlay */}
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            zIndex: 4
          }}>
            {product.bestSeller && (
              <span className="badge-lux badge-gold badge-pulse">🔥 Bestseller</span>
            )}
            {product.newArrival && (
              <span className="badge-lux badge-new">✨ New</span>
            )}
            {discountPercent > 0 && (
              <span className="badge-lux badge-wine">🎉 {discountPercent}% OFF</span>
            )}
          </div>

          {/* Wishlist Heart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            title="Add to Wishlist"
            className="btn-3d"
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#ffffff',
              color: isWishlisted ? 'var(--primary-wine)' : 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
              zIndex: 4
            }}
          >
            <Heart size={18} fill={isWishlisted ? 'var(--primary-wine)' : 'none'} />
          </button>

          {/* Quick View Button Hover Overlay */}
          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: isHovered ? 'translate(-50%, 0)' : 'translate(-50%, 20px)',
            opacity: isHovered ? 1 : 0,
            transition: 'all 0.3s ease',
            zIndex: 4
          }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="btn-secondary btn-3d"
              style={{
                padding: '0.45rem 0.95rem',
                fontSize: '0.775rem',
                background: '#ffffff',
                boxShadow: 'var(--shadow-md)',
                fontWeight: 700
              }}
            >
              <Eye size={15} />
              <span>Quick View</span>
            </button>
          </div>
        </div>

        {/* Card Content Area */}
        <div style={{
          padding: '1.1rem',
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1
        }}>
          
          {/* Rating & Stock */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.35rem',
            fontSize: '0.8rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#D4AF37', fontWeight: 700 }}>
              <Star size={14} fill="#D4AF37" />
              <span>{product.rating ? product.rating.toFixed(1) : '5.0'}</span>
              <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>({product.reviewCount || 12})</span>
            </div>

            <span style={{
              fontSize: '0.75rem',
              color: product.stock > 0 ? '#2D6A4F' : '#A4161A',
              fontWeight: 700
            }}>
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </span>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onSelectProduct(product)}
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-dark)',
              marginBottom: '0.35rem',
              cursor: 'pointer',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              fontWeight: 800
            }}
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p style={{
            fontSize: '0.825rem',
            color: 'var(--text-muted)',
            marginBottom: '0.85rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.4
          }}>
            {product.description}
          </p>

          {/* Price Area */}
          <div style={{
            marginTop: 'auto',
            paddingTop: '0.65rem',
            borderTop: '1px dashed var(--border-subtle)',
            display: 'flex',
            alignItems: 'baseline',
            gap: '0.5rem',
            marginBottom: '0.85rem'
          }}>
            <span style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              color: 'var(--primary-wine)'
            }}>
              ₹{product.salePrice.toLocaleString('en-IN')}
            </span>

            {product.price > product.salePrice && (
              <span style={{
                fontSize: '0.85rem',
                color: 'var(--text-light)',
                textDecoration: 'line-through'
              }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Action Buttons: Add to Cart & Buy Now */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.5rem'
          }}>
            <button
              onClick={handleAddClick}
              className="btn-secondary btn-3d"
              style={{
                padding: '0.55rem 0.4rem',
                fontSize: '0.8rem',
                borderRadius: 'var(--radius-sm)'
              }}
            >
              <ShoppingBag size={14} />
              <span>Add 🛒</span>
            </button>

            <button
              onClick={() => onBuyNow(product)}
              className="btn-primary btn-3d"
              style={{
                padding: '0.55rem 0.4rem',
                fontSize: '0.8rem',
                borderRadius: 'var(--radius-sm)'
              }}
            >
              <Zap size={14} />
              <span>Buy Now ⚡</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
