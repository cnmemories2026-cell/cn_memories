import React from 'react';
import { Award, Truck, Gift, Heart } from 'lucide-react';

export default function TrustBenefits() {
  const benefits = [
    {
      icon: <Award size={26} color="var(--primary-wine)" />,
      title: "Premium Quality",
      description: "Beautifully crafted with care and finest materials"
    },
    {
      icon: <Truck size={26} color="var(--primary-wine)" />,
      title: "Fast Delivery",
      description: "Quick and reliable doorstep delivery across India"
    },
    {
      icon: <Gift size={26} color="var(--primary-wine)" />,
      title: "Secure Packaging",
      description: "Packed safely for every special occasion"
    },
    {
      icon: <Heart size={26} color="var(--primary-wine)" />,
      title: "Made With Love",
      description: "Thoughtfully selected and customizable for you"
    }
  ];

  return (
    <section style={{
      padding: '3rem 0',
      background: 'var(--bg-card)',
      borderBottom: '1px solid var(--border-subtle)'
    }}>
      <div className="container-lux">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '1.5rem'
        }}>
          {benefits.map((b, idx) => (
            <div 
              key={idx}
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.1rem',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: 'var(--bg-blush)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {b.icon}
              </div>
              <div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '0.25rem', color: 'var(--text-dark)' }}>
                  {b.title}
                </h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                  {b.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
