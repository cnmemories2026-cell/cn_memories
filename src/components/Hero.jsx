import React from 'react';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';

export default function Hero({ onShopClick, onExploreClick }) {
  return (
    <section id="hero" style={{
      position: 'relative',
      padding: '4rem 0 5rem 0',
      background: 'radial-gradient(100% 100% at 50% 0%, #F7EBE8 0%, #FAF7F2 100%)',
      overflow: 'hidden'
    }}>
      <div className="container-lux" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center'
        }}>
          
          {/* Left Hero Text Content */}
          <div>
            <div className="badge-lux badge-wine" style={{ marginBottom: '1.25rem' }}>
              <Sparkles size={14} />
              <span>Personalised Luxury Keepsakes & Gifts</span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              color: 'var(--primary-wine)',
              lineHeight: 1.1,
              fontWeight: 800,
              marginBottom: '1.25rem',
              letterSpacing: '-0.02em'
            }}>
              Crafting Timeless <br />
              <span style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', fontWeight: 600, color: 'var(--accent-gold)' }}>
                CN Memories
              </span>
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
              marginBottom: '2rem',
              maxWidth: '520px'
            }}>
              Discover hand-crafted preserved rose domes, LED memory frames, personalized accessories, and gourmet celebration boxes designed to celebrate your special moments in style.
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <button onClick={onShopClick} className="btn-primary" style={{ padding: '0.9rem 2rem', fontSize: '1rem' }}>
                <span>Explore Shop Catalog</span>
                <ArrowRight size={18} />
              </button>

              <button onClick={onShopClick} className="btn-secondary" style={{ padding: '0.9rem 1.75rem', fontSize: '1rem' }}>
                <span>Personalized Keepsakes ✨</span>
              </button>
            </div>

            {/* Micro Metrics */}
            <div style={{
              display: 'flex',
              gap: '2rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border-light)'
            }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-wine)' }}>10,000+</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Memories Delivered</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-wine)' }}>4.9 ★</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Customer Satisfaction</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-wine)' }}>100%</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Handmade Quality</div>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Feature */}
          <div style={{ position: 'relative' }}>
            <div className="glass-card" style={{
              padding: '0.85rem',
              background: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-xl)',
              position: 'relative'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80" 
                alt="CN Memories Gift Collection" 
                style={{
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  borderRadius: 'var(--radius-md)'
                }}
              />

              <div style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-20px',
                background: '#ffffff',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                border: '1px solid var(--border-light)'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'var(--bg-blush)',
                  color: 'var(--primary-wine)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Heart size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--primary-wine)' }}>Handcrafted in Tamil Nadu</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mahindra City, Chengalpattu</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
