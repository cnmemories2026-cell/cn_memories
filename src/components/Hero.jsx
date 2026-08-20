import React from 'react';
import { ArrowRight, Sparkles, Heart, ShoppingBag, Gift, Flame } from 'lucide-react';

export default function Hero({ onShopClick, onExploreClick }) {
  return (
    <section id="hero" style={{
      position: 'relative',
      padding: '4rem 0 5rem 0',
      background: 'radial-gradient(120% 120% at 50% 0%, #FFE5D9 0%, #FAF6F0 60%, #FFF3EA 100%)',
      overflow: 'hidden'
    }}>
      
      {/* Decorative Floating Emojis Background Layer */}
      <div style={{ position: 'absolute', top: '10%', left: '4%', fontSize: '2.2rem', opacity: 0.8 }} className="animate-emoji-float">🛍️</div>
      <div style={{ position: 'absolute', top: '25%', right: '5%', fontSize: '2.5rem', opacity: 0.8, animationDelay: '1s' }} className="animate-emoji-float">✨</div>
      <div style={{ position: 'absolute', bottom: '15%', left: '8%', fontSize: '2.2rem', opacity: 0.7, animationDelay: '2s' }} className="animate-emoji-float">🎁</div>
      <div style={{ position: 'absolute', bottom: '20%', right: '8%', fontSize: '2rem', opacity: 0.7, animationDelay: '1.5s' }} className="animate-emoji-float">💖</div>

      <div className="container-lux" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center'
        }}>
          
          {/* Left Hero Text Content */}
          <div>
            <div className="badge-lux badge-wine badge-pulse" style={{ marginBottom: '1.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={15} />
              <span>SS Trendy Mart • Personalised Luxury Gifts & Keepsakes</span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 3.9rem)',
              color: 'var(--primary-orange-dark)',
              lineHeight: 1.1,
              fontWeight: 800,
              marginBottom: '1.25rem',
              letterSpacing: '-0.02em'
            }}>
              Crafting Timeless <br />
              <span style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', fontWeight: 600, color: 'var(--primary-orange)' }}>
                SS Trendy Mart Gifts 🛍️
              </span>
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-muted)',
              lineHeight: 1.65,
              marginBottom: '2rem',
              maxWidth: '540px'
            }}>
              Discover hand-crafted preserved rose domes, LED memory frames, custom leather accessories, mini bakery items, and celebration hampers curated for your loved ones.
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <button onClick={onShopClick} className="btn-primary btn-3d" style={{ padding: '0.9rem 2.2rem', fontSize: '1rem' }}>
                <span>🛍️ Shop All Collections</span>
                <ArrowRight size={18} />
              </button>

              <button onClick={onShopClick} className="btn-secondary btn-3d" style={{ padding: '0.9rem 1.85rem', fontSize: '1rem' }}>
                <span>🎨 Custom Keepsakes ✨</span>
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
                <div style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--primary-orange-dark)' }}>10,000+ 🎁</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Memories Delivered</div>
              </div>
              <div>
                <div style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--primary-orange-dark)' }}>4.9 ★ ⭐</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Customer Rating</div>
              </div>
              <div>
                <div style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--primary-orange-dark)' }}>100% ✨</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Quality Assured</div>
              </div>
            </div>

          </div>

          {/* Right Hero Visual 3D Feature Card */}
          <div style={{ position: 'relative' }} className="perspective-container">
            <div className="glass-card card-3d" style={{
              padding: '0.85rem',
              background: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-3d)',
              position: 'relative'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80" 
                alt="SS Trendy Mart Gift Collection" 
                style={{
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  borderRadius: 'var(--radius-md)'
                }}
              />

              <div className="celebrate-pop" style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-20px',
                background: '#ffffff',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 10px 30px rgba(255, 107, 53, 0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                border: '1px solid var(--border-light)'
              }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'var(--bg-peach)',
                  color: 'var(--primary-orange-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem'
                }}>
                  💖
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--primary-orange-dark)' }}>SS Trendy Mart Tamil Nadu</div>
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
