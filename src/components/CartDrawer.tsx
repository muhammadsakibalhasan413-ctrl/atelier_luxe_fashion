import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const FREE_SHIPPING_THRESHOLD = 300;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 25;
  const grandTotal = Math.max(0, subtotal - discountAmount + shipping);

  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'ATELIER15') {
      setDiscountPercent(15);
      setCouponMsg('15% VIP Discount Applied!');
    } else if (couponCode.trim().toUpperCase() === 'LUXE50') {
      setDiscountPercent(20);
      setCouponMsg('20% Flash Coupon Applied!');
    } else {
      setCouponMsg('Invalid Promo Code. Try "ATELIER15"');
    }
  };

  return (
    <div className={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cart-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>YOUR CART</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>({cartItems.length} items)</span>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="shipping-progress">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
            <span>
              {subtotal >= FREE_SHIPPING_THRESHOLD
                ? '🎉 You unlocked Complimentary Express Shipping!'
                : `Add $${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(0)} more for Free Shipping`}
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${freeShippingProgress}%` }} />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Your shopping bag is empty</p>
              <p style={{ fontSize: '0.88rem' }}>Discover our latest atelier collection.</p>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div key={idx} className="cart-item">
                <img src={item.product.images[0]} alt={item.product.name} className="cart-item-img" />

                <div className="cart-item-details">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600 }}>{item.product.name}</h4>
                    <button
                      onClick={() => onRemoveItem(idx)}
                      style={{ color: 'var(--text-dim)', padding: 0 }}
                      title="Remove"
                    >
                      <Trash2 style={{ width: 16, height: 16 }} />
                    </button>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Size: {item.selectedSize} | Color: {item.selectedColor}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <div className="cart-qty-ctrl">
                      <button className="qty-btn" onClick={() => onUpdateQty(idx, -1)}>
                        <Minus style={{ width: 12, height: 12 }} />
                      </button>
                      <span className="tabular" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                        {item.quantity}
                      </span>
                      <button className="qty-btn" onClick={() => onUpdateQty(idx, 1)}>
                        <Plus style={{ width: 12, height: 12 }} />
                      </button>
                    </div>

                    <span className="tabular" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                      ${(item.product.price * item.quantity).toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="coupon-row">
              <input
                type="text"
                placeholder="Promo code (e.g. ATELIER15)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button className="btn btn-secondary" style={{ minHeight: '40px', padding: '0 16px', fontSize: '0.85rem' }} onClick={handleApplyCoupon}>
                Apply
              </button>
            </div>
            {couponMsg && (
              <span style={{ fontSize: '0.78rem', color: discountPercent > 0 ? 'var(--success)' : 'var(--danger)' }}>
                {couponMsg}
              </span>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span className="tabular">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                  <span>Discount ({discountPercent}%)</span>
                  <span className="tabular">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Estimated Shipping</span>
                <span className="tabular">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 700, color: '#fff', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
                <span>Total</span>
                <span className="tabular text-gold">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn btn-primary" style={{ width: '100%' }} onClick={onCheckout}>
              <span>Proceed to Checkout</span>
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};