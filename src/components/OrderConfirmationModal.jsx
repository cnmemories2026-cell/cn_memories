import React from 'react';
import { CheckCircle2, Truck, Copy, Clock, ShieldCheck } from 'lucide-react';

export default function OrderConfirmationModal({
  order,
  onClose,
  onOpenTracking
}) {
  if (!order) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(6px)',
      zIndex: 200,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      overflowY: 'auto'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '640px',
        borderRadius: 'var(--radius-lg)',
        padding: '2.5rem 2rem',
        textAlign: 'center'
      }}>
        
        {/* Animated Icon */}
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'var(--bg-blush)',
          color: 'var(--primary-wine)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem auto',
          boxShadow: 'var(--shadow-md)'
        }}>
          <CheckCircle2 size={40} />
        </div>

        <h2 style={{ fontSize: '2.1rem', color: 'var(--primary-wine)', marginBottom: '0.4rem' }}>
          Payment Proof Submitted Successfully 🎉
        </h2>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
          Thank you, <strong>{order.customer?.fullName}</strong>! Your order is now waiting for manual payment verification by our team.
        </p>

        {/* Order ID Banner */}
        <div style={{
          background: 'var(--bg-cream)',
          border: '1px solid var(--border-light)',
          padding: '0.85rem 1.5rem',
          borderRadius: 'var(--radius-full)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1.75rem',
          fontWeight: 800,
          color: 'var(--primary-wine)',
          fontSize: '1.1rem'
        }}>
          <span>Order ID: {order.orderId}</span>
          <button 
            onClick={() => navigator.clipboard.writeText(order.orderId)} 
            title="Copy Order ID"
            style={{ color: 'var(--text-muted)' }}
          >
            <Copy size={16} />
          </button>
        </div>

        {/* Verification Status Notice */}
        <div style={{
          background: '#FFF3E0',
          border: '1px solid #FFE0B2',
          color: '#E65100',
          padding: '1rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          textAlign: 'left',
          marginBottom: '1.5rem',
          fontSize: '0.875rem'
        }}>
          <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
            <Clock size={16} />
            <span>Payment Status: Payment Verification Pending</span>
          </div>
          Our admin team is reviewing your uploaded Google Pay screenshot. Once verified, your order status will update to <strong>Confirmed</strong>.
        </div>

        {/* Summary Card */}
        <div style={{
          background: 'var(--bg-cream)',
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem',
          textAlign: 'left',
          marginBottom: '2rem',
          fontSize: '0.9rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
            <span>Grand Total (GPay / UPI):</span>
            <strong style={{ color: 'var(--primary-wine)', fontSize: '1.1rem' }}>₹{order.total?.toLocaleString('en-IN')}</strong>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Estimated Delivery:</span>
            <strong>{order.estimatedDelivery}</strong>
          </div>

          <div style={{ color: 'var(--text-muted)', fontSize: '0.825rem' }}>
            Delivering to: {order.customer?.address}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <button onClick={onClose} className="btn-secondary">
            Continue Shopping
          </button>
          
          <button 
            onClick={() => {
              onClose();
              onOpenTracking(order.orderId);
            }} 
            className="btn-primary"
          >
            <Truck size={18} />
            <span>Track Order & Status</span>
          </button>
        </div>

      </div>
    </div>
  );
}
