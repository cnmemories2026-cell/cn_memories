import React from 'react';
import { X, PackageCheck, User, ArrowRight } from 'lucide-react';

export default function OrderTrackingModal({
  isOpen,
  onClose,
  currentCustomer,
  onOpenCustomerAuth,
  onOpenCustomerAccount
}) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(6px)',
      zIndex: 180,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '520px',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        padding: '2.5rem 2rem',
        textAlign: 'center'
      }}>
        
        <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}>
          <X size={24} />
        </button>

        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'var(--bg-blush)',
          color: 'var(--primary-wine)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem auto'
        }}>
          <PackageCheck size={32} />
        </div>

        <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-wine)', marginBottom: '0.4rem' }}>
          My Orders & Live Tracking
        </h2>
        
        {currentCustomer ? (
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Welcome back, <strong>{currentCustomer.fullName}</strong>! All orders associated with your registered phone number (+91 {currentCustomer.phone}) are loaded automatically.
            </p>

            <button 
              onClick={() => {
                onClose();
                onOpenCustomerAccount();
              }}
              className="btn-primary"
              style={{ width: '100%', padding: '0.9rem', fontSize: '1rem' }}
            >
              <span>View My Orders & Timeline</span>
              <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Order tracking is automatically linked to your account. Please log in with your phone number to view all your purchases and live delivery updates.
            </p>

            <button 
              onClick={() => {
                onClose();
                onOpenCustomerAuth();
              }}
              className="btn-primary"
              style={{ width: '100%', padding: '0.9rem', fontSize: '1rem' }}
            >
              <User size={18} />
              <span>Login to View My Orders</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
