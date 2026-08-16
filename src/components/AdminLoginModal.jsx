import React, { useState } from 'react';
import { X, Phone, Lock, Eye, EyeOff, AlertCircle, RefreshCw } from 'lucide-react';

export default function AdminLoginModal({
  isOpen,
  onClose,
  onLoginSuccess
}) {
  if (!isOpen) return null;

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const authorizedPhones = ['9342044060', '8825935121'];

  const handleLoginSubmit = async (e) => {
    e?.preventDefault();
    if (loading) return; // Prevent duplicate clicks

    const cleanPhone = phone.replace(/\D/g, '');

    // 1. Frontend validation check
    if (!cleanPhone || !authorizedPhones.includes(cleanPhone)) {
      setErrorMsg("Unauthorized admin account.");
      return;
    }

    if (!password.trim()) {
      setErrorMsg("Invalid phone number or password");
      return;
    }

    setLoading(true);
    setErrorMsg('');

    // 10-Second AbortController Timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, password: password.trim() }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      const data = await res.json();

      if (res.ok && data.success) {
        onLoginSuccess(data.token || 'admin_session_valid');
      } else {
        setErrorMsg(data.message || "Invalid phone number or password");
      }
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        setErrorMsg("Unable to connect to the server. Please try again.");
      } else {
        setErrorMsg("Unable to connect to the server. Please try again.");
      }
    } finally {
      // GUARANTEED CLEANUP IN FINALLY BLOCK
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'linear-gradient(135deg, var(--primary-wine) 0%, #3B0E19 100%)',
      zIndex: 999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      width: '100vw',
      height: '100vh'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '440px',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        padding: '2.75rem 2.25rem',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
      }}>
        
        <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}>
          <X size={22} />
        </button>

        {/* Crown Emoji Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ fontSize: '3.2rem', lineHeight: 1, marginBottom: '0.4rem' }}>
            👑
          </div>
          <h2 style={{ fontSize: '1.85rem', color: 'var(--primary-wine)', fontWeight: 800, marginBottom: '0.2rem' }}>
            Admin Panel
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Welcome back, Admin
          </p>
        </div>

        {errorMsg && (
          <div style={{
            background: '#FFEBEE',
            color: '#A4161A',
            padding: '0.85rem 1rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            lineHeight: 1.4
          }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* PHONE + PASSWORD LOGIN FORM */}
        <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {/* Phone Number Input */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-dark)' }}>
              Phone Number:
            </label>
            <div style={{ position: 'relative' }}>
              <Phone size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="tel"
                required
                placeholder="Enter Admin Phone Number"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setErrorMsg(''); }}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem 0.75rem 2.6rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.95rem'
                }}
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-dark)' }}>
              Password:
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Enter Password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrorMsg(''); }}
                style={{
                  width: '100%',
                  padding: '0.75rem 2.5rem 0.75rem 2.6rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.95rem'
                }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="btn-primary" 
            disabled={loading}
            style={{ width: '100%', padding: '0.9rem', fontSize: '1.05rem', marginTop: '0.5rem', background: loading ? 'var(--text-muted)' : 'var(--primary-wine)' }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <RefreshCw size={18} className="spin-anim" />
                <span>Authenticating...</span>
              </span>
            ) : (
              <span>🔐 Login</span>
            )}
          </button>

          {errorMsg && (
            <button 
              type="button" 
              onClick={handleLoginSubmit}
              className="btn-secondary"
              style={{ width: '100%', borderColor: 'var(--primary-wine)', color: 'var(--primary-wine)', fontWeight: 700 }}
            >
              <RefreshCw size={16} />
              <span>Try Again</span>
            </button>
          )}
        </form>

      </div>
    </div>
  );
}
