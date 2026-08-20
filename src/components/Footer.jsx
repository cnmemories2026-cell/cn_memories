import React from 'react';
import { Heart, ShieldCheck, Truck, Lock, Phone, Mail, MapPin, Home } from 'lucide-react';
import logoImg from '../../logo.png';

export default function Footer({
  onNavigateSection,
  onOpenTracking,
  onOpenAdminAuth
}) {
  return (
    <footer style={{
      background: 'var(--primary-navy-dark)',
      color: '#ffffff',
      paddingTop: '4.5rem',
      paddingBottom: '2.5rem',
      marginTop: 'auto',
      borderTop: '2px solid var(--accent-gold)'
    }}>
      <div className="container-lux">
        
        {/* Main Footer 4 Columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          marginBottom: '3.5rem'
        }}>
          
          {/* Col 1: Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img 
                src={logoImg} 
                alt="SS Trendy Mart Logo" 
                style={{
                  height: '44px',
                  width: 'auto',
                  maxHeight: '44px',
                  objectFit: 'contain',
                  filter: 'brightness(1.1)'
                }} 
              />
              <span style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: '800',
                color: '#ffffff'
              }}>
                SS Trendy Mart
              </span>
            </div>

            <p style={{
              color: '#A0AEC0',
              fontSize: '0.875rem',
              lineHeight: 1.6,
              marginBottom: '1.5rem'
            }}>
              Curating luxury personalized keepsakes, preserved flowers, mini kitchenware, and artisanal celebration hampers crafted with love in Tamil Nadu.
            </p>

            <div style={{ display: 'flex', gap: '1.25rem', color: '#ffffff', flexWrap: 'wrap' }}>
              <a 
                href="https://instagram.com/ss_trendy_mart" 
                target="_blank" 
                rel="noreferrer"
                style={{ color: 'var(--accent-gold-light)', textDecoration: 'none', opacity: 0.95, fontWeight: 700, fontSize: '0.85rem' }}
              >
                📸 @ss_trendy_mart
              </a>

              <a 
                href="https://wa.me/918825935121?text=Hi%20SS%20Trendy%20Mart,%20I%20have%20a%20query%20about%20a%20product." 
                target="_blank" 
                rel="noreferrer"
                style={{ color: '#25D366', textDecoration: 'none', fontWeight: 700, fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
              >
                💬 WhatsApp Chat
              </a>
            </div>
          </div>

          {/* Col 2: Customer Care Navigation */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.15rem',
              color: 'var(--accent-gold-light)',
              marginBottom: '1.25rem'
            }}>
              Quick Navigation 🏠
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: '#CCCCCC' }}>
              <li>
                <button 
                  onClick={() => onNavigateSection('hero')} 
                  style={{ color: '#ffffff', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <Home size={16} color="var(--accent-gold)" />
                  <span>Homepage Top 🏠</span>
                </button>
              </li>
              <li><button onClick={() => onNavigateSection('shop')} style={{ color: 'inherit' }}>Shop All Gifts 🛍️</button></li>
              <li><button onClick={() => onNavigateSection('shop')} style={{ color: 'inherit' }}>Custom Keepsakes ✨</button></li>
              <li><button onClick={onOpenTracking} style={{ color: 'inherit' }}>Track Your Order 📦</button></li>
              <li><button onClick={() => onNavigateSection('reviews')} style={{ color: 'inherit' }}>Customer Reviews ❤️</button></li>
            </ul>
          </div>

          {/* Col 3: Brand & Story */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.15rem',
              color: 'var(--accent-gold-light)',
              marginBottom: '1.25rem'
            }}>
              SS Trendy Mart 🏬
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: '#CCCCCC' }}>
              <li><button onClick={() => onNavigateSection('hero')} style={{ color: 'inherit' }}>Return to Top ⬆️</button></li>
              <li><button onClick={() => onNavigateSection('shop')} style={{ color: 'inherit' }}>Product Catalog 🎁</button></li>
              <li><button onClick={() => onNavigateSection('reviews')} style={{ color: 'inherit' }}>Customer Love Stories ⭐</button></li>
              <li><span style={{ color: '#888888' }}>Privacy & Terms 📜</span></li>
              <li>
                <button 
                  onClick={onOpenAdminAuth}
                  style={{
                    color: 'var(--accent-gold-light)',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <ShieldCheck size={15} color="var(--accent-gold)" />
                  <span>Admin Portal 👑</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Support */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.15rem',
              color: 'var(--accent-gold-light)',
              marginBottom: '1.25rem'
            }}>
              Contact Us 📞
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.875rem', color: '#CCCCCC' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="var(--accent-gold)" />
                <a href="tel:8825935121" style={{ color: '#CCCCCC', textDecoration: 'none' }}>
                  +91 88259 35121
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={16} color="var(--accent-gold)" />
                <a href="mailto:cnmemories2026@gmail.com" style={{ color: '#CCCCCC', textDecoration: 'none' }}>
                  cnmemories2026@gmail.com
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={18} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Chengalpattu, Mahindra City, Tamil Nadu</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem',
          color: '#888888'
        }}>
          <div>
            © {new Date().getFullYear()} SS Trendy Mart. All rights reserved. | Chengalpattu, Mahindra City, Tamil Nadu
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <span>Verified Google Pay / UPI Payments 💳</span>
            <button 
              onClick={() => onNavigateSection('hero')}
              style={{ color: 'var(--accent-gold-light)', fontWeight: 700 }}
            >
              Back to Top ⬆️
            </button>
            <button 
              onClick={onOpenAdminAuth}
              style={{ color: 'var(--accent-gold-light)', fontWeight: 700 }}
            >
              Executive Admin 👑
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
