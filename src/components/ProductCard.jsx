import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Zap, Star } from 'lucide-react';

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

  const discountPercent = product.salePrice && product.price > product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  const currentImage = isHovered && product.images && product.images[1] 
    ? product.images[1] 
    : (product.images ? product.images[0] : '');

  return (
    <div 
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        transition: 'transform 0.35s ease, box-shadow 0.35s ease'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Area */}
      <div 
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '100%', // 1:1 Aspect ratio
          overflow: 'hidden',
          background: 'var(--bg-beige)',
          cursor: 'pointer'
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
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            transform: isHovered ? 'scale(1.08)' : 'scale(1)'
          }}
        />

        {/* Badges Overlay */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          zIndex: 2
        }}>
          {product.bestSeller && (
            <span className="badge-lux badge-gold">Best Seller</span>
          )}
          {product.newArrival && (
            <span className="badge-lux badge-new">New</span>
          )}
          {discountPercent > 0 && (
            <span className="badge-lux badge-wine">{discountPercent}% OFF</span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          title="Add to Wishlist"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: '#ffffff',
            color: isWishlisted ? 'var(--primary-wine)' : 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)',
            zIndex: 3,
            transition: 'transform 0.2s ease, color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Heart size={18} fill={isWishlisted ? 'var(--primary-wine)' : 'none'} />
        </button>

        {/* Quick View Button Hover Overlay */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: isHovered ? 'translate(-50%, 0)' : 'translate(-50%, 20px)',
          opacity: isHovered ? 1 : 0,
          transition: 'all 0.3s ease',
          zIndex: 3
        }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="btn-secondary"
            style={{
              padding: '0.45rem 1rem',
              fontSize: '0.8rem',
              background: '#ffffff',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <Eye size={15} />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Card Content Area */}
      <div style={{
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1
      }}>
        
        {/* Rating & Stock */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.4rem',
          fontSize: '0.8rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#D4AF37', fontWeight: 700 }}>
            <Star size={14} fill="#D4AF37" />
            <span>{product.rating.toFixed(1)}</span>
            <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>({product.reviewCount})</span>
          </div>

          <span style={{
            fontSize: '0.75rem',
            color: product.stock > 0 ? '#2D6A4F' : '#A4161A',
            fontWeight: 600
          }}>
            {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
          </span>
        </div>

        {/* Product Name */}
        <h3 
          onClick={() => onSelectProduct(product)}
          style={{
            fontSize: '1.1rem',
            color: 'var(--text-dark)',
            marginBottom: '0.35rem',
            cursor: 'pointer',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Short Description */}
        <p style={{
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          marginBottom: '1rem',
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
          paddingTop: '0.75rem',
          borderTop: '1px dashed var(--border-subtle)',
          display: 'flex',
          alignItems: 'baseline',
          gap: '0.6rem',
          marginBottom: '1rem'
        }}>
          <span style={{
            fontSize: '1.25rem',
            fontWeight: '800',
            color: 'var(--primary-wine)'
          }}>
            ₹{product.salePrice.toLocaleString('en-IN')}
          </span>

          {product.price > product.salePrice && (
            <span style={{
              fontSize: '0.9rem',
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
            onClick={() => onAddToCart(product)}
            className="btn-secondary"
            style={{
              padding: '0.55rem',
              fontSize: '0.825rem',
              borderRadius: 'var(--radius-sm)'
            }}
          >
            <ShoppingBag size={15} />
            <span>Add</span>
          </button>

          <button
            onClick={() => onBuyNow(product)}
            className="btn-primary"
            style={{
              padding: '0.55rem',
              fontSize: '0.825rem',
              borderRadius: 'var(--radius-sm)'
            }}
          >
            <Zap size={15} />
            <span>Buy Now</span>
          </button>
        </div>

      </div>
    </div>
  );
}
