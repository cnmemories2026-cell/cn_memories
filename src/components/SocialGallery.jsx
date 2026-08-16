import React from 'react';
import { Instagram, Heart } from 'lucide-react';

export default function SocialGallery() {
  const posts = [
    {
      img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
      caption: "Preserved rose dome lights up cozy nights ✨",
      likes: "1.2k"
    },
    {
      img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
      caption: "Anniversary LED frame memories ❤️",
      likes: "2.4k"
    },
    {
      img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80",
      caption: "Unboxing luxury artisanal gift hamper",
      likes: "890"
    },
    {
      img: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80",
      caption: "Italian leather custom keychain details 🔑",
      likes: "1.8k"
    }
  ];

  return (
    <section style={{
      padding: '4.5rem 0',
      background: 'var(--bg-card)'
    }}>
      <div className="container-lux">
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '2.5rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <span className="section-subtitle">#CNMemories Moments</span>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Follow Our Journey</h2>
          </div>

          <a 
            href="https://instagram.com/cn_memories_" 
            target="_blank" 
            rel="noreferrer"
            className="btn-secondary"
          >
            <Instagram size={18} />
            <span>Follow Us @cn_memories_</span>
          </a>
        </div>

        {/* Social Image Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '1.25rem'
        }}>
          {posts.map((post, idx) => (
            <div 
              key={idx}
              style={{
                position: 'relative',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                paddingTop: '100%',
                cursor: 'pointer'
              }}
              className="social-card-hover"
            >
              <img 
                src={post.img} 
                alt={post.caption}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease'
                }}
              />

              {/* Hover Overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(107, 29, 47, 0.75)',
                color: '#ffffff',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }} className="social-overlay">
                <Instagram size={28} style={{ marginBottom: '0.5rem' }} />
                <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>
                  {post.caption}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', fontWeight: 700 }}>
                  <Heart size={14} fill="#ffffff" />
                  <span>{post.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .social-card-hover:hover .social-overlay {
          opacity: 1 !important;
        }
        .social-card-hover:hover img {
          transform: scale(1.1) !important;
        }
      `}</style>
    </section>
  );
}
