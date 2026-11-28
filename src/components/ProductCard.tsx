import React from 'react';
import { Product } from '../types';
import { Heart, Star, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (p: Product) => void;
  onQuickView: (p: Product) => void;
  onQuickAddSize: (p: Product, size: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onQuickAddSize
}) => {
  return (
    <div className="product-card">
      <div className="card-image-wrap" onClick={() => onQuickView(product)} style={{ cursor: 'pointer' }}>
        <img src={product.images[0]} alt={product.name} className="card-image" loading="lazy" />

        <div className="card-badges">
          {product.isNew && <span className="tag-badge tag-new">NEW</span>}
          {product.isBestSeller && <span className="tag-badge tag-bestseller">BESTSELLER</span>}
          {product.originalPrice && <span className="tag-badge tag-sale">SALE</span>}
        </div>

        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          title="Wishlist"
        >
          <Heart fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className="card-quick-sizes" onClick={(e) => e.stopPropagation()}>
          <span style={{ fontSize: '0.7rem', color: '#94a3b8', alignSelf: 'center', marginRight: '4px' }}>ADD SIZE:</span>
          {product.sizes.map((s) => (
            <button
              key={s}
              className="size-pill-btn"
              onClick={() => onQuickAddSize(product, s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="card-body">
        <span className="card-brand">{product.brand}</span>
        <h3 className="card-title" onClick={() => onQuickView(product)} style={{ cursor: 'pointer' }}>
          {product.name}
        </h3>

        <div className="card-footer">
          <div className="card-price">
            <span className="price-current tabular">${product.price}</span>
            {product.originalPrice && (
              <span className="price-old tabular">${product.originalPrice}</span>
            )}
          </div>

          <div className="rating-badge tabular">
            <Star style={{ width: 14, height: 14, fill: '#fbbf24', color: '#fbbf24' }} />
            <span>{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};