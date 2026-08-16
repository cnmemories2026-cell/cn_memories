import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "How long does delivery take?",
      a: "Standard delivery across India takes 3 to 5 business days. Express shipping options (2-3 days) are available during checkout for metro cities."
    },
    {
      q: "Do you offer personalized gifts?",
      a: "Yes! Almost 80% of our products support custom name engraving, date etching, song code additions, or custom photo uploads with live visual previews."
    },
    {
      q: "Can I track my order?",
      a: "Absolutely. Once your order is placed, you receive a unique Order ID (e.g. ORD-123456). Click the 'Track Order' button in the header at any time to view real-time delivery milestones."
    },
    {
      q: "What payment methods are supported?",
      a: "We accept UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards (Visa, Mastercard, RuPay), Netbanking, and Cash on Delivery (COD)."
    },
    {
      q: "Can I cancel my order?",
      a: "Orders can be cancelled free of charge within 4 hours of placing them before customization and packaging begins. Contact support or use order management."
    },
    {
      q: "What happens if my product arrives damaged?",
      a: "All items are packed with multi-layer bubble wrap and transit safety boxes. If any item arrives damaged, we offer an immediate 100% free replacement."
    },
    {
      q: "Do you offer gift wrapping?",
      a: "Yes! Complimentary luxury ribbon gift box wrapping and a personalized handwritten message card are included on all orders over ₹999."
    },
    {
      q: "How can I contact customer support?",
      a: "Our customer care team is available 7 days a week via email at support@luxecraftgifts.com or via WhatsApp chat directly on the website."
    }
  ];

  return (
    <section id="faq" style={{
      padding: '5rem 0',
      background: 'var(--bg-cream)'
    }}>
      <div className="container-lux" style={{ maxWidth: '900px' }}>
        
        <div className="section-header">
          <span className="section-subtitle">Got Questions?</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-desc">
            Everything you need to know about our products, delivery, and personalization services.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="glass-card"
                style={{
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  border: isOpen ? '1px solid var(--primary-wine)' : '1px solid var(--border-light)'
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    background: isOpen ? 'var(--bg-blush)' : '#ffffff',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    color: isOpen ? 'var(--primary-wine)' : 'var(--text-dark)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <HelpCircle size={20} color="var(--primary-wine)" />
                    <span>{faq.q}</span>
                  </div>

                  <ChevronDown 
                    size={20} 
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      color: 'var(--primary-wine)'
                    }} 
                  />
                </button>

                {isOpen && (
                  <div style={{
                    padding: '1.25rem 1.5rem 1.5rem 3.25rem',
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    background: '#ffffff',
                    borderTop: '1px solid var(--border-subtle)'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
