import React, { useState } from 'react';
import { Mail, CheckCircle, Send } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section style={{
      padding: '4.5rem 0',
      background: 'linear-gradient(135deg, var(--bg-blush) 0%, var(--bg-cream) 100%)',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)'
    }}>
      <div className="container-lux" style={{ maxWidth: '780px', textAlign: 'center' }}>
        
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'var(--primary-wine)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem auto'
        }}>
          <Mail size={24} />
        </div>

        <h2 style={{ fontSize: '2.25rem', color: 'var(--text-dark)', marginBottom: '0.75rem' }}>
          Get Special Offers & Updates
        </h2>

        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2rem' }}>
          Subscribe to receive secret discount codes, new luxury gift collection alerts, and festive season offers.
        </p>

        {submitted ? (
          <div className="glass-card" style={{
            padding: '1.5rem',
            background: '#ffffff',
            color: '#2D6A4F',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem'
          }}>
            <CheckCircle size={20} />
            <span>Thank you for subscribing! Check your inbox for your 10% off code.</span>
          </div>
        ) : (
          <form 
            onSubmit={handleSubscribe}
            style={{
              display: 'flex',
              gap: '0.5rem',
              maxWidth: '520px',
              margin: '0 auto',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ flexGrow: 1, position: 'relative', minWidth: '240px' }}>
              <input 
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
                style={{
                  width: '100%',
                  padding: '0.85rem 1.25rem',
                  borderRadius: 'var(--radius-full)',
                  border: errorMsg ? '1px solid #A4161A' : '1px solid var(--border-subtle)',
                  background: '#ffffff',
                  fontSize: '0.95rem'
                }}
              />
              {errorMsg && (
                <div style={{
                  color: '#A4161A',
                  fontSize: '0.75rem',
                  textAlign: 'left',
                  marginTop: '0.35rem',
                  paddingLeft: '1rem',
                  fontWeight: 600
                }}>
                  {errorMsg}
                </div>
              )}
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '0.85rem 2rem' }}>
              <span>Subscribe</span>
              <Send size={16} />
            </button>
          </form>
        )}

      </div>
    </section>
  );
}
