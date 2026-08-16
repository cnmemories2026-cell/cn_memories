import React, { useState } from 'react';
import { X, Search, PackageCheck, Clock, CheckCircle2, XCircle, Truck, Eye } from 'lucide-react';

export default function CustomerMyOrdersModal({
  isOpen,
  onClose,
  allOrders = []
}) {
  if (!isOpen) return null;

  const [queryInput, setQueryInput] = useState('');
  const [searchedOrders, setSearchedOrders] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedOrderDetail, setSelectedOrderDetail] = useState(null);

  const handleSearch = (e) => {
    e?.preventDefault();
    if (!queryInput.trim()) return;

    const q = queryInput.trim().toLowerCase();
    const matches = allOrders.filter(o => 
      o.orderId.toLowerCase().includes(q) || 
      (o.customer && o.customer.phone && o.customer.phone.includes(q)) ||
      (o.customer && o.customer.email && o.customer.email.toLowerCase().includes(q))
    );

    setSearchedOrders(matches);
    setHasSearched(true);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(5px)',
      zIndex: 180,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      overflowY: 'auto'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '780px',
        maxHeight: '90vh',
        overflowY: 'auto',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        padding: '2.5rem 2rem'
      }}>
        
        <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}>
          <X size={24} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.4rem' }}>
          <PackageCheck size={26} color="var(--primary-wine)" />
          <h2 style={{ fontSize: '1.8rem', color: 'var(--primary-wine)', marginBottom: 0 }}>
            My Orders & Payment Status
          </h2>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Enter your Order ID (e.g. SSTM-20260814-0001) or Phone Number to view your purchases and payment verification status.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
          <input 
            type="text"
            required
            placeholder="Enter Order ID or Phone Number..."
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            style={{
              flexGrow: 1,
              padding: '0.75rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.95rem'
            }}
          />
          <button type="submit" className="btn-primary">
            <Search size={16} />
            <span>Search Orders</span>
          </button>
        </form>

        {/* Results List */}
        {hasSearched && (
          <div>
            {searchedOrders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                No orders found matching "{queryInput}". Please verify your Order ID or phone number.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {searchedOrders.map((ord) => (
                  <div key={ord.orderId} className="glass-card" style={{ padding: '1.5rem', background: 'var(--bg-cream)' }}>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
                      <div>
                        <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-wine)' }}>{ord.orderId}</div>
                        <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>Placed on: {new Date(ord.createdDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-wine)' }}>₹{ord.total?.toLocaleString('en-IN')}</div>
                        <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>Payment: Google Pay / UPI</div>
                      </div>
                    </div>

                    {/* Payment Status Alert Banner */}
                    {ord.paymentStatus === 'Payment Rejected' ? (
                      <div style={{ background: '#FFEBEE', color: '#A4161A', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <XCircle size={18} />
                        <span>Payment verification failed. Please contact support or upload a valid payment screenshot.</span>
                      </div>
                    ) : ord.paymentStatus === 'Payment Verified' ? (
                      <div style={{ background: '#E8F5E9', color: '#2D6A4F', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <CheckCircle2 size={18} />
                        <span>Payment Verified! Your order is being processed for dispatch.</span>
                      </div>
                    ) : (
                      <div style={{ background: '#FFF3E0', color: '#E65100', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={18} />
                        <span>Payment Status: Payment Verification Pending</span>
                      </div>
                    )}

                    {/* Items Overview */}
                    <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', marginBottom: '1rem' }}>
                      {ord.items?.map((it, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffffff', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.825rem' }}>
                          <img src={it.product.images[0]} alt="img" style={{ width: '32px', height: '32px', borderRadius: '4px', objectFit: 'cover' }} />
                          <span>{it.product.name} (x{it.quantity})</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                        Order Status: <strong style={{ color: 'var(--primary-wine)' }}>{ord.orderStatus}</strong> {ord.trackingId && `(Tracking: ${ord.trackingId})`}
                      </div>

                      <button 
                        onClick={() => setSelectedOrderDetail(ord)}
                        className="btn-secondary"
                        style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
                      >
                        <Eye size={15} />
                        <span>View Order Details</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Detailed Single Order Modal Popup */}
        {selectedOrderDetail && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.8)',
            zIndex: 210,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}>
            <div className="glass-card" style={{ background: '#ffffff', width: '100%', maxWidth: '600px', padding: '2rem', borderRadius: 'var(--radius-lg)', position: 'relative' }}>
              <button onClick={() => setSelectedOrderDetail(null)} style={{ position: 'absolute', top: '1rem', right: '1rem' }}><X size={22} /></button>
              
              <h3 style={{ fontSize: '1.4rem', color: 'var(--primary-wine)', marginBottom: '0.2rem' }}>Order Details — {selectedOrderDetail.orderId}</h3>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Delivering to: {selectedOrderDetail.customer?.fullName} ({selectedOrderDetail.customer?.phone})</div>

              <div style={{ background: 'var(--bg-cream)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.85rem' }}>
                <div><strong>Address:</strong> {selectedOrderDetail.customer?.address}</div>
                <div><strong>Estimated Delivery:</strong> {selectedOrderDetail.estimatedDelivery}</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem' }}>
                {selectedOrderDetail.items?.map((it, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.4rem' }}>
                    <span>{it.product.name} (x{it.quantity})</span>
                    <strong>₹{(it.product.salePrice * it.quantity).toLocaleString('en-IN')}</strong>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Subtotal</span><span>₹{selectedOrderDetail.subtotal}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Shipping</span><span>₹{selectedOrderDetail.shippingFee}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary-wine)' }}><span>Grand Total</span><span>₹{selectedOrderDetail.total}</span></div>
              </div>

              <button onClick={() => setSelectedOrderDetail(null)} className="btn-primary" style={{ width: '100%' }}>Close Details</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
