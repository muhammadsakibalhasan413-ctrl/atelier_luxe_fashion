import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, ShoppingBag, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X />
        </button>

        {/* Gallery */}
        <div className="modal-gallery">
          <img src={product.images[activeImg] || product.images[0]} alt={product.name} className="main-image" />
          <div className="thumbs">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                className={`thumb-btn ${activeImg === idx ? 'active' : ''}`}
                onClick={() => setActiveImg(idx)}
              >
                <img src={img} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="modal-info">
          <div>
            <span className="card-brand">{product.brand}</span>
            <h2 style={{ fontFamily: 'var(--font-display)', margin: '4px 0 12px', fontSize: '1.8rem' }}>
              {product.name}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div className="card-price">
                <span className="price-current tabular" style={{ fontSize: '1.6rem' }}>
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="price-old tabular">${product.originalPrice}</span>
                )}
              </div>

              <div className="rating-badge tabular" style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '20px' }}>
                <Star style={{ width: 14, height: 14, fill: '#fbbf24', color: '#fbbf24' }} />
                <span>{product.rating} ({product.reviewsCount} reviews)</span>
              </div>
            </div>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            {product.description}
          </p>

          {/* Color swatches */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              COLOR: <span style={{ color: '#fff' }}>{selectedColor}</span>
            </label>
            <div className="swatch-group">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  className={`swatch-btn ${selectedColor === c.name ? 'active' : ''}`}
                  style={{ backgroundColor: c.hex }}
                  onClick={() => setSelectedColor(c.name)}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                SELECT SIZE
              </label>
              <span style={{ fontSize: '0.78rem', color: 'var(--accent)', textDecoration: 'underline', cursor: 'pointer' }}>
                Fit & Measurement Guide
              </span>
            </div>
            <div className="size-selector">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`size-btn ${selectedSize === s ? 'active' : ''}`}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Action button */}
          <button
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
            onClick={() => {
              onAddToCart(product, selectedSize, selectedColor);
              onClose();
            }}
          >
            <ShoppingBag />
            <span>Add to Cart — ${product.price}</span>
          </button>

          {/* Perks */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', paddingTop: '16px', borderTop: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Truck style={{ color: 'var(--accent)', width: 16, height: 16 }} />
              <span>Free Express Delivery</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck style={{ color: 'var(--accent)', width: 16, height: 16 }} />
              <span>Authenticity Guaranteed</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <RefreshCw style={{ color: 'var(--accent)', width: 16, height: 16 }} />
              <span>30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};