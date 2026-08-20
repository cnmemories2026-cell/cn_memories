import React from 'react';
import { ArrowRight, Heart, Crown } from 'lucide-react';

export default function SpecialOffer({ onShopNow }) {
  return (
    <section style={{
      padding: '4.5rem 0',
      background: 'var(--bg-cream)'
    }}>
      <div className="container-lux">
        <div style={{
          position: 'relative',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #0F1C3F 0%, #0A132C 100%)',
          color: '#ffffff',
          padding: '4rem 3rem',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '2rem',
          border: '2px solid var(--accent-gold)'
        }}>
          {/* Subtle Decorative Circle Overlay */}
          <div style={{
            position: 'absolute',
            right: '-10%',
            top: '-50%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          {/* Left Text Content */}
          <div style={{ maxWidth: '580px', zIndex: 2 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'rgba(212, 175, 55, 0.2)',
              color: 'var(--accent-gold-light)',
              border: '1px solid var(--accent-gold)',
              padding: '0.35rem 0.9rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.825rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1rem'
            }}>
              <Crown size={14} color="var(--accent-gold-light)" />
              <span>Limited Time Royal Offer</span>
            </div>

            <h2 style={{
              color: '#ffffff',
              fontSize: '2.6rem',
              marginBottom: '1rem',
              lineHeight: 1.2
            }}>
              Make Someone Smile Today ❤️
            </h2>

            <p style={{
              color: '#E2E8F0',
              fontSize: '1.1rem',
              marginBottom: '2rem',
              lineHeight: 1.6
            }}>
              Special gifts for special people. Get complimentary luxury gift packaging and custom message card on all orders placed this week!
            </p>

            <button 
              onClick={onShopNow}
              className="btn-3d"
              style={{
                background: 'linear-gradient(135deg, #D4AF37 0%, #B89218 100%)',
                color: '#0F1C3F',
                padding: '0.95rem 2.25rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 800,
                fontSize: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
                border: '1px solid #F4D068'
              }}
            >
              <span>Explore Special Offers 🎁</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Right Visual Image */}
          <div style={{
            position: 'relative',
            zIndex: 2,
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            border: '4px solid var(--accent-gold)',
            overflow: 'hidden',
            boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
            flexShrink: 0
          }}>
            <img 
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
              alt="Special Gift Celebration"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
