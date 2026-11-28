import React from 'react';
import { Order } from '../types';
import { PackageCheck, Truck, Clock, CheckCircle2, MapPin } from 'lucide-react';

interface OrderTrackerProps {
  orders: Order[];
  onSimulateStage: (orderId: string) => void;
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({ orders, onSimulateStage }) => {
  const STAGES = ['Order Placed', 'Tailoring & Prep', 'Quality Check', 'Dispatched', 'Delivered'];

  const getStageIndex = (status: string) => STAGES.indexOf(status);

  return (
    <div className="container tracker-layout">
      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 32px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '0 0 10px' }}>
          Live Order Pipeline & Shipment
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          Track atelier tailoring, artisan inspection, and global express delivery status in real-time.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="pipeline-card" style={{ textAlign: 'center', padding: '48px 20px' }}>
          <Clock style={{ width: 48, height: 48, color: 'var(--text-dim)', margin: '0 auto 16px' }} />
          <h3>No Orders Found</h3>
          <p style={{ color: 'var(--text-muted)' }}>Place an order from the storefront collection to see your live delivery tracking timeline.</p>
        </div>
      ) : (
        orders.map((order) => {
          const currentStageIndex = getStageIndex(order.status);
          const progressPercent = (currentStageIndex / (STAGES.length - 1)) * 100;

          return (
            <div key={order.id} className="pipeline-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', paddingBottom: '20px', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>ORDER REFERENCE</span>
                  <h3 style={{ margin: '4px 0 0', fontFamily: 'var(--font-display)' }}>{order.id}</h3>
                </div>

                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ESTIMATED DELIVERY</span>
                  <div style={{ fontWeight: 600, color: 'var(--success)' }}>{order.estimatedDelivery}</div>
                </div>

                <button
                  className="btn btn-secondary"
                  style={{ minHeight: '38px', fontSize: '0.82rem' }}
                  onClick={() => onSimulateStage(order.id)}
                >
                  <Clock style={{ width: 14, height: 14 }} /> Advance Status Demo
                </button>
              </div>

              {/* Step Timeline Visual */}
              <div className="timeline-track">
                <div className="timeline-line" />
                <div className="timeline-progress" style={{ width: `${progressPercent}%` }} />

                {STAGES.map((stageName, idx) => {
                  const isCompleted = idx < currentStageIndex;
                  const isActive = idx === currentStageIndex;
                  return (
                    <div
                      key={stageName}
                      className={`timeline-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
                    >
                      <div className="step-node">
                        {isCompleted ? <CheckCircle2 style={{ width: 18, height: 18 }} /> : idx + 1}
                      </div>
                      <span style={{ fontSize: '0.82rem', fontWeight: isActive ? 700 : 500, color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}>
                        {stageName}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Order Items & Shipping Address Details */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <div>
                  <h4 style={{ margin: '0 0 12px', fontSize: '0.95rem' }}>Purchased Items</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {order.items.map((item, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img src={item.product.images[0]} alt="" style={{ width: '42px', height: '52px', objectFit: 'cover', borderRadius: '4px' }} />
                        <div>
                          <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{item.product.name}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Size {item.selectedSize} | Qty {item.quantity}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 style={{ margin: '0 0 12px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin style={{ width: 16, height: 16, color: 'var(--accent)' }} /> Delivery Destination
                  </h4>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    <div style={{ color: '#fff', fontWeight: 600 }}>{order.shippingAddress.fullName}</div>
                    <div>{order.shippingAddress.street}</div>
                    <div>{order.shippingAddress.city}, {order.shippingAddress.zipCode}</div>
                    <div>{order.shippingAddress.country}</div>
                    <div style={{ marginTop: '8px', color: 'var(--accent)', fontSize: '0.8rem' }}>Tracking: {order.trackingCode}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};