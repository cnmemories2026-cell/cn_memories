import React, { useState } from 'react';
import { X, User, Package, Truck, Heart, MapPin, LogOut, CheckCircle2, Clock, XCircle, Eye, Check, ExternalLink } from 'lucide-react';

export default function CustomerAccountModal({
  isOpen,
  onClose,
  customer,
  onLogout,
  orders = [],
  onOpenWishlist
}) {
  if (!isOpen || !customer) return null;

  const [activeTab, setActiveTab] = useState('orders'); // orders, profile, address
  const [selectedOrderDetail, setSelectedOrderDetail] = useState(null);

  // Filter orders belonging strictly to this customer's authenticated phone number
  const cleanCustPhone = String(customer.phone || '').replace(/\D/g, '');
  const customerOrders = orders.filter(o => 
    o.customer && o.customer.phone && String(o.customer.phone).replace(/\D/g, '') === cleanCustPhone
  );

  // Timeline Step Definitions
  const timelineSteps = [
    { id: 'Order Placed', label: 'Order Placed' },
    { id: 'Payment Verified', label: 'Payment Verified' },
    { id: 'Confirmed', label: 'Confirmed' },
    { id: 'Packed', label: 'Packed' },
    { id: 'Shipped', label: 'Shipped' },
    { id: 'Out for Delivery', label: 'Out for Delivery' },
    { id: 'Delivered', label: 'Delivered' }
  ];

  const getActiveStepIndex = (status) => {
    const idx = timelineSteps.findIndex(s => s.id === status);
    return idx !== -1 ? idx : 0;
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.8)',
      backdropFilter: 'blur(6px)',
      zIndex: 230,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      overflowY: 'auto'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '840px',
        maxHeight: '92vh',
        overflowY: 'auto',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }}>
        
        {/* Modal Header */}
        <div style={{
          padding: '1.5rem 2rem',
          background: 'var(--bg-cream)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: 'var(--primary-wine)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              fontWeight: 800
            }}>
              {customer.fullName ? customer.fullName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--primary-wine)', marginBottom: 0 }}>
                My Account — {customer.fullName}
              </h3>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Phone: +91 {customer.phone} {customer.email && `| ${customer.email}`}
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={24} />
          </button>
        </div>

        {/* Tab Selection */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-subtle)',
          background: '#ffffff',
          padding: '0 1.5rem',
          gap: '1rem',
          overflowX: 'auto'
        }}>
          {[
            { id: 'orders', label: `My Orders (${customerOrders.length})`, icon: <Package size={16} /> },
            { id: 'profile', label: 'My Profile', icon: <User size={16} /> },
            { id: 'address', label: 'Saved Address', icon: <MapPin size={16} /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '1rem 0.75rem',
                fontWeight: 700,
                fontSize: '0.875rem',
                color: activeTab === tab.id ? 'var(--primary-wine)' : 'var(--text-muted)',
                borderBottom: activeTab === tab.id ? '3px solid var(--primary-wine)' : '3px solid transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: MY ORDERS */}
        {activeTab === 'orders' && (
          <div style={{ padding: '2rem', overflowY: 'auto', flexGrow: 1 }}>
            {customerOrders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: 'var(--text-muted)' }}>
                <Package size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                <h4 style={{ color: 'var(--primary-wine)', marginBottom: '0.5rem' }}>No Orders Found</h4>
                <p style={{ fontSize: '0.9rem' }}>You have not placed any gift orders yet with phone number +91 {customer.phone}.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {customerOrders.map((ord) => {
                  const activeStepIdx = getActiveStepIndex(ord.orderStatus);
                  const hasCourierInfo = ord.trackingId || ord.courierName || ord.trackingUrl;

                  return (
                    <div key={ord.orderId} className="glass-card" style={{ padding: '1.5rem', background: 'var(--bg-cream)' }}>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem', marginBottom: '0.85rem' }}>
                        <div>
                          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-wine)' }}>{ord.orderId}</div>
                          <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>Placed on: {new Date(ord.createdDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-wine)' }}>₹{ord.total?.toLocaleString('en-IN')}</div>
                          <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>GPay / UPI Payment</div>
                        </div>
                      </div>

                      {/* Payment Status Alert Banner */}
                      {ord.paymentStatus === 'Payment Verified' ? (
                        <div style={{ background: '#E8F5E9', color: '#2D6A4F', padding: '0.5rem 0.85rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <CheckCircle2 size={16} />
                          <span>Payment Verified ✓ | Order Status: {ord.orderStatus}</span>
                        </div>
                      ) : ord.paymentStatus === 'Payment Rejected' ? (
                        <div style={{ background: '#FFEBEE', color: '#A4161A', padding: '0.5rem 0.85rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <XCircle size={16} />
                          <span>Payment Verification Failed. Contact support.</span>
                        </div>
                      ) : (
                        <div style={{ background: '#FFF3E0', color: '#E65100', padding: '0.5rem 0.85rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Clock size={16} />
                          <span>Payment Status: Payment Verification Pending</span>
                        </div>
                      )}

                      {/* Products Summary */}
                      <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', marginBottom: '1rem' }}>
                        {ord.items?.map((it, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffffff', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.825rem' }}>
                            <img src={it.product.images[0]} alt="img" style={{ width: '32px', height: '32px', borderRadius: '4px', objectFit: 'cover' }} />
                            <span>{it.product.name} (x{it.quantity})</span>
                          </div>
                        ))}
                      </div>

                      {/* 6-STEP VISUAL TRACKING TIMELINE */}
                      <div style={{ background: '#ffffff', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-wine)', marginBottom: '0.75rem' }}>
                          Live Order Progress Timeline:
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                          {timelineSteps.map((step, idx) => {
                            const isCompleted = idx <= activeStepIdx;
                            const isCurrent = idx === activeStepIdx;

                            return (
                              <div key={step.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '70px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
                                <div style={{
                                  width: '26px',
                                  height: '26px',
                                  borderRadius: '50%',
                                  background: isCurrent ? 'var(--primary-wine)' : isCompleted ? '#2D6A4F' : 'var(--bg-cream)',
                                  color: isCompleted || isCurrent ? '#ffffff' : 'var(--text-muted)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '0.7rem',
                                  fontWeight: 800,
                                  marginBottom: '0.35rem',
                                  border: isCurrent ? '2px solid var(--accent-gold)' : '1px solid var(--border-subtle)'
                                }}>
                                  {isCompleted ? <Check size={14} /> : (idx + 1)}
                                </div>
                                <span style={{ fontSize: '0.675rem', fontWeight: isCurrent ? 800 : 500, color: isCurrent ? 'var(--primary-wine)' : 'var(--text-muted)', lineHeight: 1.1 }}>
                                  {step.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* CONDITIONAL COURIER DETAILS SECTION */}
                      {hasCourierInfo && (
                        <div style={{ background: '#ffffff', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div style={{ fontSize: '0.85rem' }}>
                            {ord.courierName && <span style={{ marginRight: '1rem' }}><strong>Courier:</strong> {ord.courierName}</span>}
                            {ord.trackingId && <span><strong>Tracking ID:</strong> <strong style={{ color: 'var(--primary-wine)' }}>{ord.trackingId}</strong></span>}
                          </div>

                          {ord.trackingUrl && (
                            <a 
                              href={ord.trackingUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="btn-primary"
                              style={{ padding: '0.35rem 0.75rem', fontSize: '0.775rem' }}
                            >
                              <span>Track Shipment</span>
                              <ExternalLink size={14} />
                            </a>
                          )}
                        </div>
                      )}

                      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                        <button 
                          onClick={() => setSelectedOrderDetail(ord)}
                          className="btn-secondary"
                          style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
                        >
                          <Eye size={15} />
                          <span>View Full Details</span>
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROFILE */}
        {activeTab === 'profile' && (
          <div style={{ padding: '2rem', overflowY: 'auto', flexGrow: 1 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '2rem' }}>
              <div style={{ background: 'var(--bg-cream)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Full Name</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary-wine)' }}>{customer.fullName}</div>
              </div>

              <div style={{ background: 'var(--bg-cream)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Registered Phone</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-dark)' }}>+91 {customer.phone}</div>
              </div>

              <div style={{ background: 'var(--bg-cream)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Email Address</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-dark)' }}>{customer.email || 'N/A'}</div>
              </div>

              <div style={{ background: 'var(--bg-cream)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Account Status</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#2D6A4F' }}>Authenticated Customer ✓</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={() => { onClose(); onOpenWishlist(); }} className="btn-secondary">
                <Heart size={18} />
                <span>View My Wishlist</span>
              </button>

              <button onClick={onLogout} className="btn-primary" style={{ background: '#A4161A', marginLeft: 'auto' }}>
                <LogOut size={18} />
                <span>Logout Account</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: SAVED ADDRESS */}
        {activeTab === 'address' && (
          <div style={{ padding: '2rem', overflowY: 'auto', flexGrow: 1 }}>
            <h4 style={{ fontSize: '1.1rem', color: 'var(--primary-wine)', marginBottom: '0.5rem' }}>Default Delivery Address</h4>
            <div className="glass-card" style={{ padding: '1.25rem', background: 'var(--bg-cream)' }}>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{customer.fullName}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>
                {customer.address || "No address saved yet. Your address will be saved automatically upon your next checkout."}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Phone: +91 {customer.phone}</div>
            </div>
          </div>
        )}

        {/* DETAILED SINGLE ORDER POPUP */}
        {selectedOrderDetail && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 260,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}>
            <div className="glass-card" style={{ background: '#ffffff', width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem', borderRadius: 'var(--radius-lg)', position: 'relative' }}>
              <button onClick={() => setSelectedOrderDetail(null)} style={{ position: 'absolute', top: '1rem', right: '1rem' }}><X size={22} /></button>
              
              <h3 style={{ fontSize: '1.4rem', color: 'var(--primary-wine)', marginBottom: '0.2rem' }}>Order Details — {selectedOrderDetail.orderId}</h3>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Placed on: {new Date(selectedOrderDetail.createdDate).toLocaleDateString('en-IN')}</div>

              <div style={{ background: 'var(--bg-cream)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.85rem' }}>
                <div><strong>Delivery Address:</strong> {selectedOrderDetail.customer?.address}</div>
                <div><strong>Estimated Delivery:</strong> {selectedOrderDetail.estimatedDelivery}</div>
                
                {selectedOrderDetail.courierName && <div><strong>Courier:</strong> {selectedOrderDetail.courierName}</div>}
                {selectedOrderDetail.trackingId && <div><strong>Tracking ID:</strong> <span style={{ color: 'var(--primary-wine)', fontWeight: 700 }}>{selectedOrderDetail.trackingId}</span></div>}
                {selectedOrderDetail.trackingUrl && (
                  <div style={{ marginTop: '0.35rem' }}>
                    <a href={selectedOrderDetail.trackingUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-wine)', fontWeight: 700, textDecoration: 'underline' }}>
                      Track Shipment on Courier Site 🔗
                    </a>
                  </div>
                )}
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
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Fixed Shipping Fee</span><span>₹{selectedOrderDetail.shippingFee}</span></div>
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
