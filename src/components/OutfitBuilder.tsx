import React, { useState } from 'react';
import { Product, OutfitSelection } from '../types';
import { Sparkles, Plus, Check, ShoppingBag, RefreshCw } from 'lucide-react';

interface OutfitBuilderProps {
  products: Product[];
  onAddOutfitToCart: (items: Product[]) => void;
}

export const OutfitBuilder: React.FC<OutfitBuilderProps> = ({ products, onAddOutfitToCart }) => {
  const [outfit, setOutfit] = useState<OutfitSelection>({});

  const tops = products.filter((p) => p.category === 'Men' || p.category === 'Women');
  const outerwears = products.filter((p) => p.category === 'Outerwear');
  const bottoms = products.filter((p) => p.category === 'Women' || p.name.toLowerCase().includes('trouser'));
  const accessories = products.filter((p) => p.category === 'Accessories');

  const selectedItems = [outfit.top, outfit.outerwear, outfit.bottom, outfit.footwear].filter(Boolean) as Product[];
  
  const rawTotal = selectedItems.reduce((acc, item) => acc + item.price, 0);
  const BUNDLE_DISCOUNT = selectedItems.length >= 2 ? 0.15 : 0; // 15% discount for 2+ items
  const discountedTotal = rawTotal * (1 - BUNDLE_DISCOUNT);

  const clearOutfit = () => setOutfit({});

  return (
    <div className="container outfit-studio">
      <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 32px' }}>
        <div className="eyebrow" style={{ margin: '0 auto 12px' }}>
          <Sparkles />
          <span>INTERACTIVE STYLIST</span>
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '0 0 10px' }}>
          Wardrobe Lookbook Studio
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          Curate a full ensemble by selecting garments below. Build a look of 2 or more pieces to automatically save <strong style={{ color: 'var(--accent)' }}>15% OFF</strong> the total outfit bundle.
        </p>
      </div>

      <div className="studio-grid">
        {/* Visual Mannequin Stage */}
        <div className="mannequin-stage">
          {/* Outerwear Slot */}
          <div className={`slot-card ${outfit.outerwear ? 'filled' : ''}`}>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>LAYER 1: OUTERWEAR</span>
            {outfit.outerwear ? (
              <>
                <img src={outfit.outerwear.images[0]} alt={outfit.outerwear.name} className="slot-img" />
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{outfit.outerwear.name}</span>
                <span className="tabular text-gold" style={{ fontSize: '0.85rem' }}>${outfit.outerwear.price}</span>
              </>
            ) : (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '20px' }}>Select an overcoat or blazer</span>
            )}
          </div>

          {/* Top Slot */}
          <div className={`slot-card ${outfit.top ? 'filled' : ''}`}>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>LAYER 2: TOP / KNIT</span>
            {outfit.top ? (
              <>
                <img src={outfit.top.images[0]} alt={outfit.top.name} className="slot-img" />
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{outfit.top.name}</span>
                <span className="tabular text-gold" style={{ fontSize: '0.85rem' }}>${outfit.top.price}</span>
              </>
            ) : (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '20px' }}>Select shirt or knitwear</span>
            )}
          </div>

          {/* Bottom Slot */}
          <div className={`slot-card ${outfit.bottom ? 'filled' : ''}`}>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>BOTTOM: TROUSERS</span>
            {outfit.bottom ? (
              <>
                <img src={outfit.bottom.images[0]} alt={outfit.bottom.name} className="slot-img" />
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{outfit.bottom.name}</span>
                <span className="tabular text-gold" style={{ fontSize: '0.85rem' }}>${outfit.bottom.price}</span>
              </>
            ) : (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '20px' }}>Select trousers or skirt</span>
            )}
          </div>

          {/* Accessories Slot */}
          <div className={`slot-card ${outfit.footwear ? 'filled' : ''}`}>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>ACCENT & FOOTWEAR</span>
            {outfit.footwear ? (
              <>
                <img src={outfit.footwear.images[0]} alt={outfit.footwear.name} className="slot-img" />
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{outfit.footwear.name}</span>
                <span className="tabular text-gold" style={{ fontSize: '0.85rem' }}>${outfit.footwear.price}</span>
              </>
            ) : (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '20px' }}>Select boots or handbag</span>
            )}
          </div>
        </div>

        {/* Outfit Summary Sidebar */}
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Ensemble Summary</h3>
            <button onClick={clearOutfit} style={{ fontSize: '0.8rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <RefreshCw style={{ width: 14, height: 14 }} /> Clear
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {selectedItems.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Choose items from the selector tab to start designing your outfit.</p>
            ) : (
              selectedItems.map((item) => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{item.name}</span>
                  <span className="tabular">${item.price}</span>
                </div>
              ))
            )}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
            {BUNDLE_DISCOUNT > 0 && (
              <div style={{ background: 'rgba(52, 211, 153, 0.1)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '8px 12px', borderRadius: '8px', color: 'var(--success)', fontSize: '0.82rem', marginBottom: '12px', textAlign: 'center' }}>
                🎁 15% Lookbook Bundle Savings Applied!
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
              <span>Outfit Total:</span>
              <span className="tabular text-gold">${discountedTotal.toFixed(2)}</span>
            </div>

            <button
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={selectedItems.length === 0}
              onClick={() => onAddOutfitToCart(selectedItems)}
            >
              <ShoppingBag />
              <span>Add Full Look to Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Wardrobe Selector Catalog */}
      <div style={{ marginTop: '48px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '20px' }}>Select Garments For Your Look</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h4 style={{ color: 'var(--accent)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>1. Outerwear Layer</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginTop: '12px' }}>
              {outerwears.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setOutfit({ ...outfit, outerwear: outfit.outerwear?.id === p.id ? undefined : p })}
                  style={{
                    background: outfit.outerwear?.id === p.id ? 'var(--bg-card)' : 'var(--bg-surface)',
                    border: `1px solid ${outfit.outerwear?.id === p.id ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: '12px',
                    padding: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <img src={p.images[0]} alt={p.name} style={{ width: '50px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>${p.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--accent)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>2. Knitwear & Tops</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginTop: '12px' }}>
              {tops.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setOutfit({ ...outfit, top: outfit.top?.id === p.id ? undefined : p })}
                  style={{
                    background: outfit.top?.id === p.id ? 'var(--bg-card)' : 'var(--bg-surface)',
                    border: `1px solid ${outfit.top?.id === p.id ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: '12px',
                    padding: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <img src={p.images[0]} alt={p.name} style={{ width: '50px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>${p.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--accent)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>3. Trousers & Footwear</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginTop: '12px' }}>
              {bottoms.concat(accessories).map((p) => (
                <div
                  key={p.id}
                  onClick={() => setOutfit({ ...outfit, footwear: outfit.footwear?.id === p.id ? undefined : p })}
                  style={{
                    background: outfit.footwear?.id === p.id ? 'var(--bg-card)' : 'var(--bg-surface)',
                    border: `1px solid ${outfit.footwear?.id === p.id ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: '12px',
                    padding: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <img src={p.images[0]} alt={p.name} style={{ width: '50px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>${p.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};