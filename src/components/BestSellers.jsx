import React from 'react';
import ProductCard from './ProductCard';

export default function BestSellers({
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
  onAddToCart,
  onBuyNow
}) {
  const bestSellers = products.filter(p => p.bestSeller || p.rating >= 4.8).slice(0, 4);

  return (
    <section style={{
      padding: '4.5rem 0',
      background: 'var(--bg-card)',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)'
    }}>
      <div className="container-lux">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Most Loved Gifts</span>
          <h2 className="section-title">Customer Favorites</h2>
          <p className="section-desc">
            Discover our top-rated keepsakes and bestselling gift arrangements.
          </p>
        </div>

        {/* Bestseller Grid / Mobile Scroll */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '2rem'
        }}>
          {bestSellers.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              isWishlisted={wishlistIds.includes(prod.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
