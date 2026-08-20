import React, { useState } from 'react';
import { X, ShieldCheck, Upload, ArrowRight, CheckCircle2, Copy, Check, AlertCircle, ArrowLeft, RefreshCw, Smartphone, Sparkles } from 'lucide-react';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems = [],
  totals,
  shippingFee = 70,
  upiId = "thinshan13-2@oksbi",
  upiPhone = "8825935121",
  onOrderComplete
}) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1); // 1: Shipping Details, 2: GPay Instructions, 3: Screenshot Upload & Submit, 4: Order Placed Success
  
  // Shipping Form Data
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [giftNote, setGiftNote] = useState('');

  // Payment Screenshot & Submission State
  const [paymentScreenshot, setPaymentScreenshot] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState(null);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);

  // Client-Side Canvas Image Compression (Max 1000px, 70% JPEG quality, ~120KB)
  const compressScreenshot = (file) => {
    return new Promise((resolve, reject) => {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type.toLowerCase())) {
        reject(new Error("Unsupported file format. Please upload JPG, PNG, or WEBP image."));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const maxDim = 1000;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
          resolve(compressedBase64);
        };
        img.onerror = () => reject(new Error("Invalid image file."));
        img.src = e.target.result;
      };
      reader.onerror = () => reject(new Error("Error reading file."));
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setSubmitError('');
      const compressedDataUrl = await compressScreenshot(file);
      setPaymentScreenshot(compressedDataUrl);
      setScreenshotPreview(compressedDataUrl);
    } catch (err) {
      setSubmitError(err.message || "Failed to process image.");
    }
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'upi') {
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !phone || !address || !pincode) {
      setSubmitError("Please fill out all required shipping details.");
      return;
    }
    setSubmitError('');
    setStep(2); // Proceed to GPay details
  };

  // ROBUST ORDER SUBMISSION WITH 12S TIMEOUT, FINALLY BLOCK, AND IDEMPOTENCY SAFETY
  const handleSubmitPaymentProof = async () => {
    if (isSubmitting) return; // Prevent duplicate clicks

    if (!paymentScreenshot) {
      setSubmitError("Please select and upload your Google Pay payment screenshot.");
      return;
    }

    if (cartItems.length === 0) {
      setSubmitError("Your cart is empty.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    // 12-Second Timeout AbortController
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const orderPayload = {
      customer: {
        fullName,
        phone,
        address: `${address}, ${city} - ${pincode}`,
        giftNote
      },
      items: cartItems,
      subtotal: totals.subtotal,
      shippingFee: totals.deliveryFee || shippingFee,
      discount: totals.discount || 0,
      total: totals.total,
      paymentScreenshot
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      const data = await res.json();

      if (res.ok && data.success) {
        setCreatedOrder(data.order);
        onOrderComplete(data.order);
        setStep(4); // Move directly to Order Placed Success screen!
      } else {
        setSubmitError(data.message || "Unable to submit your order right now. Please check your connection and try again.");
      }
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        setSubmitError("Request timed out. Unable to submit your order right now. Please check your connection and try again.");
      } else {
        setSubmitError("Unable to submit your order right now. Please check your connection and try again.");
      }
    } finally {
      // GUARANTEED RESET IN FINALLY BLOCK
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(6px)',
      zIndex: 210,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      overflowY: 'auto'
    }}>
      <div className="glass-card" style={{
        background: '#ffffff',
        width: '94vw',
        maxWidth: '680px',
        maxHeight: '92vh',
        overflowY: 'auto',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        padding: '1.75rem 1.25rem'
      }}>
        
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--text-muted)' }}>
          <X size={22} />
        </button>

        {/* Checkout Header & Steps */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-wine)', marginBottom: '0.25rem' }}>
            <ShieldCheck size={20} />
            <h2 style={{ fontSize: '1.25rem', marginBottom: 0, color: 'var(--primary-wine)', fontWeight: 800 }}>
              {step === 1 && 'Step 1: Shipping Details 🚚'}
              {step === 2 && 'Step 2: Google Pay Payment 💳'}
              {step === 3 && 'Step 3: Upload Screenshot 📸'}
              {step === 4 && '🎉 SALE COMPLETED! Order Placed'}
            </h2>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Grand Total: <strong style={{ color: 'var(--primary-wine)', fontSize: '0.95rem' }}>₹{totals?.total?.toLocaleString('en-IN')}</strong> (₹{totals?.subtotal} + ₹{totals?.deliveryFee || shippingFee} Shipping)
          </div>
        </div>

        {submitError && (
          <div style={{
            background: '#FFEBEE',
            color: '#A4161A',
            padding: '0.75rem 0.85rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.825rem',
            fontWeight: 600,
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{submitError}</span>
          </div>
        )}

        {/* STEP 1: SHIPPING DETAILS */}
        {step === 1 && (
          <form onSubmit={handleShippingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, marginBottom: '0.3rem' }}>Full Name *</label>
              <input type="text" required placeholder="Enter recipient full name" value={fullName} onChange={(e) => setFullName(e.target.value)} style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.9rem' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, marginBottom: '0.3rem' }}>Phone Number *</label>
                <input type="tel" required placeholder="10-digit phone" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.9rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, marginBottom: '0.3rem' }}>Pincode *</label>
                <input type="text" required placeholder="6-digit pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.9rem' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, marginBottom: '0.3rem' }}>Delivery Address *</label>
              <textarea required rows={2} placeholder="House/Flat No., Street, Area, Landmark" value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.9rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, marginBottom: '0.3rem' }}>Personalized Gift Note (Optional)</label>
              <input type="text" placeholder="Add a sweet note inside the box..." value={giftNote} onChange={(e) => setGiftNote(e.target.value)} style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.9rem' }} />
            </div>

            <button type="submit" className="btn-primary btn-3d" style={{ marginTop: '0.5rem', width: '100%', padding: '0.85rem', fontSize: '0.95rem' }}>
              <span>Proceed to GPay / UPI Payment 💳</span>
              <ArrowRight size={18} />
            </button>
          </form>
        )}

        {/* STEP 2: GPAY DETAILS & INSTRUCTIONS */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ background: 'var(--bg-cream)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                Transfer exact amount <strong style={{ color: 'var(--primary-wine)', fontSize: '1rem' }}>₹{totals?.total?.toLocaleString('en-IN')}</strong> using any UPI App (GPay, PhonePe, Paytm, BHIM):
              </div>

              {/* UPI ID Copy Box */}
              <div style={{ background: '#ffffff', padding: '0.75rem 0.85rem', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', border: '1px solid var(--border-subtle)' }}>
                <div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: 600 }}>Google Pay UPI ID</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--primary-wine)', wordBreak: 'break-all' }}>{upiId}</div>
                </div>
                <button onClick={() => handleCopy(upiId, 'upi')} className="btn-secondary btn-3d" style={{ padding: '0.4rem 0.65rem', fontSize: '0.75rem' }}>
                  {copiedUpi ? <Check size={14} color="#2D6A4F" /> : <Copy size={14} />}
                  <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* UPI Phone Copy Box */}
              <div style={{ background: '#ffffff', padding: '0.75rem 0.85rem', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border-subtle)' }}>
                <div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: 600 }}>GPay Phone Number</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-dark)' }}>+91 {upiPhone}</div>
                </div>
                <button onClick={() => handleCopy(upiPhone, 'phone')} className="btn-secondary btn-3d" style={{ padding: '0.4rem 0.65rem', fontSize: '0.75rem' }}>
                  {copiedPhone ? <Check size={14} color="#2D6A4F" /> : <Copy size={14} />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button onClick={() => setStep(1)} className="btn-secondary btn-3d">
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>

              <button onClick={() => setStep(3)} className="btn-primary btn-3d">
                <span>Upload Screenshot 📸</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: UPLOAD SCREENSHOT & SUBMIT */}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            <div style={{ background: 'var(--bg-cream)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <label style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '1.5rem',
                border: '2px dashed var(--primary-wine)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                background: '#ffffff'
              }}>
                <Upload size={28} color="var(--primary-wine)" />
                <div>
                  <div style={{ fontWeight: 800, color: 'var(--primary-wine)', fontSize: '0.9rem' }}>
                    {paymentScreenshot ? 'Change Payment Screenshot' : 'Choose Payment Screenshot'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    JPG, PNG, WEBP (Auto-Compressed)
                  </div>
                </div>
                <input type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} style={{ display: 'none' }} />
              </label>

              {screenshotPreview && (
                <div style={{ marginTop: '0.85rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.775rem', fontWeight: 700, color: '#2D6A4F', marginBottom: '0.35rem' }}>Screenshot Ready ✓</div>
                  <img src={screenshotPreview} alt="Preview" style={{ maxHeight: '140px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', objectFit: 'contain' }} />
                </div>
              )}
            </div>

            {/* BUTTON CONTROLS WITH RECOVERY */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button 
                type="button"
                onClick={() => setStep(2)} 
                className="btn-secondary btn-3d"
                disabled={isSubmitting}
              >
                <ArrowLeft size={16} />
                <span>Back to GPay</span>
              </button>

              <button 
                type="button"
                onClick={handleSubmitPaymentProof} 
                className="btn-primary btn-3d"
                disabled={isSubmitting || !paymentScreenshot}
                style={{ padding: '0.85rem', fontSize: '0.95rem', background: isSubmitting ? 'var(--text-muted)' : 'var(--primary-wine)' }}
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw size={16} className="spin-anim" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Proof 📦</span>
                    <CheckCircle2 size={16} />
                  </>
                )}
              </button>
            </div>

            {submitError && (
              <button 
                type="button" 
                onClick={handleSubmitPaymentProof}
                className="btn-secondary btn-3d"
                style={{ marginTop: '0.5rem', width: '100%', borderColor: 'var(--primary-wine)', color: 'var(--primary-wine)', fontWeight: 700 }}
              >
                <RefreshCw size={16} />
                <span>Try Again</span>
              </button>
            )}

          </div>
        )}

        {/* STEP 4: ORDER PLACED SUCCESS PAGE */}
        {step === 4 && createdOrder && (
          <div style={{ textAlign: 'center', padding: '0.5rem 0' }} className="celebrate-pop">
            <div style={{
              width: '68px',
              height: '68px',
              borderRadius: '50%',
              background: '#E8F5E9',
              color: '#2D6A4F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto',
              boxShadow: '0 8px 24px rgba(45, 106, 79, 0.2)'
            }}>
              <CheckCircle2 size={38} />
            </div>

            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-wine)', fontWeight: 800, marginBottom: '0.3rem' }}>
              🎉 SALE COMPLETED!
            </h3>
            
            <div style={{ background: '#FFF3E0', color: '#E65100', display: 'inline-block', padding: '0.3rem 0.95rem', borderRadius: 'var(--radius-full)', fontWeight: 800, fontSize: '0.8rem', marginBottom: '1.25rem' }}>
              ✨ Payment Verification Pending
            </div>

            <div className="glass-card" style={{ background: 'var(--bg-cream)', padding: '1.1rem', borderRadius: 'var(--radius-md)', textAlign: 'left', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Order ID</div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary-wine)' }}>{createdOrder.orderId}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Amount Paid</div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary-wine)' }}>₹{createdOrder.total?.toLocaleString('en-IN')}</div>
                </div>
              </div>

              <p style={{ color: 'var(--text-dark)', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
                Thank you for shopping with <strong>SS Trendy Mart</strong>! Your payment proof has been submitted successfully and stock has been allocated. Our team will process your order soon! 🎁
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button 
                onClick={onClose}
                className="btn-secondary btn-3d"
                style={{ padding: '0.75rem' }}
              >
                <span>Continue Shopping 🛍️</span>
              </button>

              <button 
                onClick={onClose}
                className="btn-primary btn-3d"
                style={{ padding: '0.75rem' }}
              >
                <span>View Order 📦</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
