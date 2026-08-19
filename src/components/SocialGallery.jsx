import React from 'react';
import { Instagram } from 'lucide-react';

export default function SocialGallery() {
  return (
    <section style={{
      padding: '3rem 0',
      background: 'var(--bg-card)',
      borderTop: '1px solid var(--border-light)'
    }}>
      <div className="container-lux">
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem',
          background: 'var(--bg-cream)',
          padding: '2rem 2.5rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-subtle)'
        }}>
          <div>
            <span className="section-subtitle" style={{ fontSize: '1.15rem' }}>#CNMemories Moments</span>
            <h2 className="section-title" style={{ marginBottom: 0, fontSize: '1.8rem', color: 'var(--primary-wine)' }}>
              Follow Our Journey on Instagram
            </h2>
          </div>

          <a 
            href="https://instagram.com/cn_memories_" 
            target="_blank" 
            rel="noreferrer"
            className="btn-primary"
            style={{ padding: '0.85rem 1.75rem' }}
          >
            <Instagram size={20} />
            <span>Follow Us @cn_memories_</span>
          </a>
        </div>

      </div>
    </section>
  );
}
