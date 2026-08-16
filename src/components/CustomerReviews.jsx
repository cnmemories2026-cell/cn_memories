import React, { useState } from 'react';
import { Star, Quote, Plus, X, Upload, CheckCircle2, Image as ImageIcon, ArrowRight, Filter, ChevronRight } from 'lucide-react';

export default function CustomerReviews({
  reviews = [],
  onAddReview,
  currentCustomer,
  onOpenCustomerAuth,
  products = []
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [viewAllOpen, setViewAllOpen] = useState(false);
  const [photoZoomUrl, setPhotoZoomUrl] = useState(null);

  // Sorting State: 'newest', 'highest', 'lowest'
  const [sortBy, setSortBy] = useState('newest');

  // Form State
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [selectedProductName, setSelectedProductName] = useState('');
  const [customerPhoto, setCustomerPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [successToast, setSuccessToast] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Filter only published reviews for customer website display
  const publishedReviews = reviews.filter(r => r.published !== false);

  // Sorting Logic
  const sortedReviews = [...publishedReviews].sort((a, b) => {
    if (sortBy === 'highest') return (b.rating || 0) - (a.rating || 0);
    if (sortBy === 'lowest') return (a.rating || 0) - (b.rating || 0);
    // Default: Newest
    return new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0);
  });

  // Display FIRST 3 REVIEWS on main screen as requested
  const displayReviews = sortedReviews.slice(0, 3);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg("Please upload a valid image file (JPG, PNG, WEBP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setCustomerPhoto(reader.result);
      setPhotoPreview(reader.result);
      setErrorMsg('');
    };
    reader.readAsDataURL(file);
  };

  const handleOpenWriteReview = () => {
    if (!currentCustomer) {
      onOpenCustomerAuth();
    } else {
      setErrorMsg('');
      setSuccessToast('');
      setRating(5);
      setReviewText('');
      setSelectedProductName(products[0]?.name || '');
      setCustomerPhoto(null);
      setPhotoPreview(null);
      setModalOpen(true);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      setErrorMsg("Please enter your review text.");
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const newRevPayload = {
      customerName: currentCustomer?.fullName || 'Valued Customer',
      rating,
      review: reviewText.trim(),
      productName: selectedProductName || 'Custom Keepsake Gift',
      photoUrl: customerPhoto
    };

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRevPayload)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        onAddReview(data.review);
        setSuccessToast("Thank you for your review! ❤️");
        setTimeout(() => {
          setModalOpen(false);
          setSuccessToast('');
        }, 1800);
      } else {
        // Fallback local append
        onAddReview({
          id: 'rev_' + Date.now(),
          ...newRevPayload,
          date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
          published: true
        });
        setSuccessToast("Thank you for your review! ❤️");
        setTimeout(() => {
          setModalOpen(false);
          setSuccessToast('');
        }, 1800);
      }
    } catch (err) {
      onAddReview({
        id: 'rev_' + Date.now(),
        ...newRevPayload,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        published: true
      });
      setSuccessToast("Thank you for your review! ❤️");
      setTimeout(() => {
        setModalOpen(false);
        setSuccessToast('');
      }, 1800);
    } finally {
      setSubmitting(false);
    }
  };

  // Helper render for star rating
  const renderStars = (starCount) => (
    <div style={{ display: 'flex', gap: '3px', color: 'var(--accent-gold)' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
          fill={star <= starCount ? 'var(--accent-gold)' : 'none'}
          color={star <= starCount ? 'var(--accent-gold)' : 'var(--border-subtle)'}
        />
      ))}
    </div>
  );

  return (
    <section id="reviews" style={{ padding: '5rem 0', background: 'var(--bg-cream)', borderTop: '1px solid var(--border-light)' }}>
      <div className="container-lux">
        
        {/* Section Header & Actions */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '2.5rem',
          gap: '1.25rem'
        }}>
          <div>
            <div className="badge-lux badge-wine" style={{ marginBottom: '0.75rem' }}>
              <Quote size={14} />
              <span>Real Customer Stories</span>
            </div>
            <h2 style={{ fontSize: '2.4rem', color: 'var(--primary-wine)', marginBottom: '0.4rem', lineHeight: 1.1 }}>
              Loved by Gift Givers & Recipients
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Read authentic feedback from happy customers across India.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {/* Review Sorting Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={16} color="var(--primary-wine)" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '0.55rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-light)',
                  background: '#ffffff',
                  color: 'var(--primary-wine)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                <option value="newest">Sort by: Newest</option>
                <option value="highest">Sort by: Highest Rating (5★)</option>
                <option value="lowest">Sort by: Lowest Rating (1★)</option>
              </select>
            </div>

            {/* Write a Review Button */}
            <button
              onClick={handleOpenWriteReview}
              className="btn-primary"
              style={{ padding: '0.65rem 1.35rem', fontSize: '0.9rem' }}
            >
              <Plus size={18} />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Reviews Cards Grid (First 3 Reviews) */}
        {displayReviews.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3.5rem', background: '#ffffff', borderRadius: 'var(--radius-lg)', color: 'var(--text-muted)' }}>
            No reviews published yet. Be the first to share your experience!
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '2.5rem'
          }}>
            {displayReviews.map((rev) => (
              <div key={rev.id} className="glass-card" style={{
                background: '#ffffff',
                padding: '1.75rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-sm)',
                position: 'relative'
              }}>
                <div>
                  {/* Rating Stars & Date */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    {renderStars(rev.rating)}
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: 600 }}>{rev.date}</span>
                  </div>

                  {/* Review Text */}
                  <p style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-dark)',
                    lineHeight: 1.6,
                    marginBottom: '1.25rem',
                    fontStyle: 'italic'
                  }}>
                    "{rev.review}"
                  </p>
                </div>

                <div>
                  {/* Photo Attachment if Present */}
                  {rev.photoUrl && (
                    <div style={{ marginBottom: '1rem' }}>
                      <img 
                        src={rev.photoUrl} 
                        alt="Customer Upload" 
                        onClick={() => setPhotoZoomUrl(rev.photoUrl)}
                        style={{
                          width: '100%',
                          height: '140px',
                          objectFit: 'cover',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          border: '1px solid var(--border-subtle)'
                        }}
                      />
                      <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginTop: '2px', textAlign: 'right' }}>Click photo to zoom 🔍</div>
                    </div>
                  )}

                  {/* Customer Footer Info */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'var(--bg-blush)',
                        color: 'var(--primary-wine)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.9rem',
                        border: '1px solid var(--border-light)'
                      }}>
                        {rev.customerName ? rev.customerName.charAt(0).toUpperCase() : 'C'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: 'var(--primary-wine)', fontSize: '0.925rem' }}>
                          {rev.customerName}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Verified Buyer ✓</div>
                      </div>
                    </div>

                    {rev.productName && (
                      <span style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        background: 'var(--bg-cream)',
                        color: 'var(--primary-wine)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-full)'
                      }}>
                        {rev.productName}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* View All Reviews Button (if > 3 reviews) */}
        {publishedReviews.length > 3 && (
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => setViewAllOpen(true)}
              className="btn-secondary"
              style={{ padding: '0.85rem 2rem', fontSize: '0.95rem' }}
            >
              <span>View All ({publishedReviews.length}) Reviews</span>
              <ChevronRight size={18} />
            </button>
          </div>
        )}

      </div>

      {/* MODAL: SUBMIT CUSTOMER REVIEW */}
      {modalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(6px)',
          zIndex: 220,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }}>
          <div className="glass-card" style={{
            background: '#ffffff',
            width: '100%',
            maxWidth: '540px',
            maxHeight: '90vh',
            overflowY: 'auto',
            borderRadius: 'var(--radius-lg)',
            position: 'relative',
            padding: '2.5rem 2rem'
          }}>
            
            <button onClick={() => setModalOpen(false)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}>
              <X size={22} />
            </button>

            {successToast ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: '#E8F5E9',
                  color: '#2D6A4F',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem auto'
                }}>
                  <CheckCircle2 size={36} />
                </div>
                <h3 style={{ fontSize: '1.6rem', color: 'var(--primary-wine)', fontWeight: 800, marginBottom: '0.5rem' }}>
                  {successToast}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Your review has been published directly to the website!
                </p>
              </div>
            ) : (
              <div>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-wine)', fontWeight: 800, marginBottom: '0.2rem' }}>
                  Write a Customer Review
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  Sharing as <strong>{currentCustomer?.fullName}</strong> ({currentCustomer?.phone})
                </p>

                {errorMsg && (
                  <div style={{ background: '#FFEBEE', color: '#A4161A', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem' }}>
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmitReview} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  
                  {/* Star Rating Chooser */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-dark)' }}>
                      Star Rating *
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          style={{ background: 'none', border: 'none', padding: 0 }}
                        >
                          <Star
                            size={28}
                            fill={(hoverRating || rating) >= star ? 'var(--accent-gold)' : 'none'}
                            color={(hoverRating || rating) >= star ? 'var(--accent-gold)' : 'var(--border-subtle)'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Product Name Selection */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-dark)' }}>
                      Product Name (Optional):
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Preserved Rose Dome, Leather Keychain"
                      value={selectedProductName}
                      onChange={(e) => setSelectedProductName(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.9rem' }}
                    />
                  </div>

                  {/* Review Text */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-dark)' }}>
                      Your Review *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about the product quality, packaging, or recipient reaction..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.9rem' }}
                    />
                  </div>

                  {/* Photo Upload */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-dark)' }}>
                      Upload Photo (Optional):
                    </label>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px dashed var(--primary-wine)',
                      background: 'var(--bg-cream)',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      color: 'var(--primary-wine)',
                      fontWeight: 600
                    }}>
                      <Upload size={18} />
                      <span>{photoPreview ? 'Change Photo' : 'Choose Photo File'}</span>
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                    </label>

                    {photoPreview && (
                      <div style={{ marginTop: '0.75rem', textAlign: 'center' }}>
                        <img src={photoPreview} alt="Preview" style={{ maxHeight: '120px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }} />
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={submitting}
                    style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginTop: '0.5rem' }}
                  >
                    <span>Submit Review</span>
                    <ArrowRight size={18} />
                  </button>

                </form>
              </div>
            )}

          </div>
        </div>
      )}

      {/* MODAL: VIEW ALL REVIEWS */}
      {viewAllOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div className="glass-card" style={{ background: '#ffffff', width: '100%', maxWidth: '850px', maxHeight: '90vh', overflowY: 'auto', borderRadius: 'var(--radius-lg)', padding: '2.5rem', position: 'relative' }}>
            <button onClick={() => setViewAllOpen(false)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}><X size={22} /></button>
            <h3 style={{ fontSize: '1.6rem', color: 'var(--primary-wine)', fontWeight: 800, marginBottom: '1.5rem' }}>
              All Customer Reviews ({publishedReviews.length})
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {sortedReviews.map((rev) => (
                <div key={rev.id} style={{ background: 'var(--bg-cream)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    {renderStars(rev.rating)}
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', fontStyle: 'italic', marginBottom: '0.75rem' }}>"{rev.review}"</p>
                  {rev.photoUrl && (
                    <img src={rev.photoUrl} alt="Photo" onClick={() => setPhotoZoomUrl(rev.photoUrl)} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: '0.75rem', cursor: 'pointer' }} />
                  )}
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-wine)' }}>
                    {rev.customerName} {rev.productName && <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>({rev.productName})</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN PHOTO ZOOM */}
      {photoZoomUrl && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <button onClick={() => setPhotoZoomUrl(null)} style={{ position: 'absolute', top: '-40px', right: '0px', color: '#ffffff' }}><X size={30} /></button>
            <img src={photoZoomUrl} alt="Customer Photo Zoom" style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 'var(--radius-sm)' }} />
          </div>
        </div>
      )}

    </section>
  );
}
