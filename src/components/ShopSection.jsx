import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import { Search, SlidersHorizontal, RotateCcw, Sparkles } from 'lucide-react';

export default function ShopSection({
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  searchQuery,
  setSearchQuery
}) {
  // Filter States
  const [maxPrice, setMaxPrice] = useState(3000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filterFeatured, setFilterFeatured] = useState(false);
  const [filterBestSeller, setFilterBestSeller] = useState(false);
  const [filterNewArrival, setFilterNewArrival] = useState(false);

  // Sort State
  const [sortBy, setSortBy] = useState('featured');

  // Reset Filters
  const handleReset = () => {
    setSearchQuery('');
    setMaxPrice(3000);
    setInStockOnly(false);
    setFilterFeatured(false);
    setFilterBestSeller(false);
    setFilterNewArrival(false);
    setSortBy('featured');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search query matching Name, Description, or Product Code
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q);
        const matchesCode = p.code ? p.code.toLowerCase().includes(q) : false;
        if (!matchesName && !matchesDesc && !matchesCode) return false;
      }

      // Price filter
      if (p.salePrice > maxPrice) return false;

      // Stock filter
      if (inStockOnly && p.stock <= 0) return false;

      // Badges filter
      if (filterFeatured && !p.featured) return false;
      if (filterBestSeller && !p.bestSeller) return false;
      if (filterNewArrival && !p.newArrival) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.salePrice - b.salePrice;
      if (sortBy === 'price-desc') return b.salePrice - a.salePrice;
      if (sortBy === 'newest') return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
      if (sortBy === 'popular') return b.reviewCount - a.reviewCount;
      // Default: featured first
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, searchQuery, maxPrice, inStockOnly, filterFeatured, filterBestSeller, filterNewArrival, sortBy]);

  return (
    <section id="shop" style={{
      padding: '5rem 0',
      background: 'var(--bg-cream)'
    }}>
      <div className="container-lux">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Handpicked Luxury Collection</span>
          <h2 className="section-title">Find Something Special</h2>
          <p className="section-desc">
            Explore our curated catalog of meaningful gifts, preserved blooms, and custom keepsakes.
          </p>
        </div>

        {/* Search & Control Toolbar */}
        <div className="glass-card" style={{
          padding: '1.5rem',
          marginBottom: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}>
          
          {/* Top Bar: Search Input & Sort Dropdown */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            justifyContent: 'space-between'
          }}>
            
            {/* Search Input Box */}
            <div style={{
              position: 'relative',
              flexGrow: 1,
              minWidth: '260px'
            }}>
              <Search size={18} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }} />
              <input 
                type="text"
                placeholder="Search by gift name, description, or code (e.g. LUX-FLW-01)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem 0.75rem 2.8rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-subtle)',
                  background: '#ffffff',
                  fontSize: '0.9rem',
                  color: 'var(--text-dark)'
                }}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    fontWeight: '700'
                  }}
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)' }}>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '0.75rem 1.25rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-subtle)',
                  background: '#ffffff',
                  fontSize: '0.9rem',
                  color: 'var(--text-dark)',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                <option value="featured">Featured First</option>
                <option value="newest">New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

          </div>

          {/* Filter Bar Controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.875rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: 'var(--primary-wine)' }}>
              <SlidersHorizontal size={16} />
              <span>Filters:</span>
            </div>

            {/* Price Filter Slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Max Price: <strong>₹{maxPrice}</strong></span>
              <input 
                type="range"
                min="300"
                max="3000"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ accentColor: 'var(--primary-wine)', cursor: 'pointer' }}
              />
            </div>

            {/* Badge Toggles */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={filterBestSeller} 
                onChange={(e) => setFilterBestSeller(e.target.checked)}
                style={{ accentColor: 'var(--primary-wine)' }}
              />
              <span>Best Sellers</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={filterNewArrival} 
                onChange={(e) => setFilterNewArrival(e.target.checked)}
                style={{ accentColor: 'var(--primary-wine)' }}
              />
              <span>New Arrivals</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={inStockOnly} 
                onChange={(e) => setInStockOnly(e.target.checked)}
                style={{ accentColor: 'var(--primary-wine)' }}
              />
              <span>In Stock Only</span>
            </label>

            {/* Reset Button */}
            <button 
              onClick={handleReset}
              style={{
                marginLeft: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--primary-wine)',
                fontWeight: 700,
                fontSize: '0.825rem'
              }}
            >
              <RotateCcw size={14} />
              <span>Reset All</span>
            </button>
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((prod) => (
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
        ) : (
          /* Empty Search State */
          <div className="glass-card" style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            maxWidth: '500px',
            margin: '2rem auto'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--bg-blush)',
              color: 'var(--primary-wine)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto'
            }}>
              <Sparkles size={32} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>No Gifts Found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              We couldn't find any gifts matching your exact search or filter criteria.
            </p>
            <button onClick={handleReset} className="btn-primary">
              <RotateCcw size={16} />
              <span>Reset Filters & Show All</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
