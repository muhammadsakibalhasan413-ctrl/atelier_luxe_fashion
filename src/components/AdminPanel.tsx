import React, { useState } from 'react';
import { Product } from '../types';
import { BarChart3, Package, AlertTriangle, Plus, Edit2, CheckCircle2 } from 'lucide-react';

interface AdminPanelProps {
  products: Product[];
  onUpdateStock: (id: string, newStock: number) => void;
  onUpdatePrice: (id: string, newPrice: number) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ products, onUpdateStock, onUpdatePrice }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempStock, setTempStock] = useState<number>(0);
  const [tempPrice, setTempPrice] = useState<number>(0);

  const totalCatalogItems = products.reduce((acc, p) => acc + p.stock, 0);
  const lowStockItems = products.filter((p) => p.stock < 10);
  const totalValuation = products.reduce((acc, p) => acc + p.price * p.stock, 0);

  const handleEdit = (p: Product) => {
    setEditingId(p.id);
    setTempStock(p.stock);
    setTempPrice(p.price);
  };

  const handleSave = (id: string) => {
    onUpdateStock(id, tempStock);
    onUpdatePrice(id, tempPrice);
    setEditingId(null);
  };

  return (
    <div className="container admin-layout">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: 0 }}>
            POS Stock & Inventory Control Hub
          </h2>
          <p style={{ color: 'var(--text-muted)', margin: '4px 0 0' }}>
            Real-time warehouse inventory levels, stock reordering thresholds, and revenue telemetry.
          </p>
        </div>
      </div>

      {/* Stats Overview Grid */}
      <div className="stats-row">
        <div className="stat-card">
          <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', textTransform: 'uppercase' }}>TOTAL CATALOG UNITS</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, margin: '8px 0 4px', color: '#fff' }} className="tabular">
            {totalCatalogItems} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>pcs</span>
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--success)' }}>Across {products.length} product SKUs</span>
        </div>

        <div className="stat-card">
          <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', textTransform: 'uppercase' }}>WAREHOUSE VALUATION</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, margin: '8px 0 4px', color: 'var(--accent)' }} className="tabular">
            ${totalValuation.toLocaleString()}
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Estimated Retail Stock Value</span>
        </div>

        <div className="stat-card">
          <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', textTransform: 'uppercase' }}>LOW STOCK ALERTS</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, margin: '8px 0 4px', color: lowStockItems.length > 0 ? 'var(--warning)' : 'var(--success)' }} className="tabular">
            {lowStockItems.length} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>SKUs</span>
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Items under 10 units in stock</span>
        </div>
      </div>

      {/* Sales Velocity Chart Visualization SVG */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>Weekly Sales Telemetry</h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>Live Store Analytics</span>
        </div>

        <svg viewBox="0 0 600 120" style={{ width: '100%', height: '140px' }}>
          <defs>
            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e6c687" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#e6c687" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M0,90 Q100,20 200,60 T400,30 T600,10 L600,120 L0,120 Z" fill="url(#chartGlow)" />
          <path d="M0,90 Q100,20 200,60 T400,30 T600,10" fill="none" stroke="#e6c687" strokeWidth="3" />
          {/* Data Points */}
          <circle cx="0" cy="90" r="4" fill="#e6c687" />
          <circle cx="100" cy="35" r="4" fill="#e6c687" />
          <circle cx="200" cy="60" r="4" fill="#e6c687" />
          <circle cx="300" cy="40" r="4" fill="#e6c687" />
          <circle cx="400" cy="30" r="4" fill="#e6c687" />
          <circle cx="500" cy="20" r="4" fill="#e6c687" />
          <circle cx="600" cy="10" r="4" fill="#e6c687" />
        </svg>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-dim)', paddingTop: '8px' }}>
          <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
        </div>
      </div>

      {/* Inventory Management Table */}
      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>PRODUCT GARMENT</th>
              <th>BRAND</th>
              <th>CATEGORY</th>
              <th>RETAIL PRICE</th>
              <th>STOCK LEVEL</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const isEditing = editingId === p.id;
              const isLow = p.stock < 10;
              return (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img src={p.images[0]} alt="" style={{ width: '40px', height: '48px', objectFit: 'cover', borderRadius: '4px' }} />
                      <span style={{ fontWeight: 600 }}>{p.name}</span>
                    </div>
                  </td>
                  <td>{p.brand}</td>
                  <td>
                    <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px' }}>
                      {p.category}
                    </span>
                  </td>
                  <td>
                    {isEditing ? (
                      <input
                        type="number"
                        value={tempPrice}
                        onChange={(e) => setTempPrice(Number(e.target.value))}
                        style={{ width: '80px', background: 'var(--bg-card)', border: '1px solid var(--accent)', color: '#fff', padding: '4px 8px', borderRadius: '4px' }}
                      />
                    ) : (
                      <span className="tabular text-gold">${p.price}</span>
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input
                        type="number"
                        value={tempStock}
                        onChange={(e) => setTempStock(Number(e.target.value))}
                        style={{ width: '70px', background: 'var(--bg-card)', border: '1px solid var(--accent)', color: '#fff', padding: '4px 8px', borderRadius: '4px' }}
                      />
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span className="tabular" style={{ fontWeight: 600, color: isLow ? 'var(--warning)' : '#fff' }}>
                          {p.stock} units
                        </span>
                        {isLow && <AlertTriangle style={{ width: 14, height: 14, color: 'var(--warning)' }} title="Low Stock Warning" />}
                      </div>
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <button
                        className="btn btn-primary"
                        style={{ minHeight: '32px', padding: '0 12px', fontSize: '0.8rem' }}
                        onClick={() => handleSave(p.id)}
                      >
                        <CheckCircle2 style={{ width: 14, height: 14 }} /> Save
                      </button>
                    ) : (
                      <button
                        className="btn btn-secondary"
                        style={{ minHeight: '32px', padding: '0 12px', fontSize: '0.8rem' }}
                        onClick={() => handleEdit(p)}
                      >
                        <Edit2 style={{ width: 14, height: 14 }} /> Edit
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};