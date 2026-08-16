import React from 'react';
import { Award, HeartHandshake, Sparkles, MapPin } from 'lucide-react';

export default function AboutBrand() {
  return (
    <section id="about" style={{ padding: '5rem 0', background: 'var(--bg-cream)' }}>
      <div className="container-lux">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center'
        }}>
          
          <div>
            <div className="badge-lux badge-wine" style={{ marginBottom: '1rem' }}>
              <Sparkles size={14} />
              <span>Our Studio Story</span>
            </div>

            <h2 style={{ fontSize: '2.4rem', color: 'var(--primary-wine)', marginBottom: '1.25rem' }}>
              Crafting Cherished Moments at <br />
              <span style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', color: 'var(--accent-gold)' }}>
                CN Memories
              </span>
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              Founded in <strong>Chengalpattu, Mahindra City, Tamil Nadu</strong>, <strong>CN Memories</strong> was born out of a passion to turn fleeting life milestones into everlasting physical keepsakes.
            </p>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              Whether it’s a real Ecuadorian rose preserved for 3 years, an illuminated acrylic memory frame, or custom leather items, every gift is carefully curated to bring genuine warmth and joy to your loved ones.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                <Award size={24} color="var(--primary-wine)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', color: 'var(--primary-wine)', marginBottom: '0.25rem' }}>Artisanal Quality</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Every item inspected for flawless finish before dispatch.</p>
              </div>

              <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                <MapPin size={24} color="var(--primary-wine)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', color: 'var(--primary-wine)', marginBottom: '0.25rem' }}>Mahindra City, TN</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Handcrafted in Chengalpattu, Tamil Nadu.</p>
              </div>
            </div>
          </div>

          <div>
            <img 
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80" 
              alt="CN Memories Studio Space"
              style={{ width: '100%', height: '440px', objectFit: 'cover', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
