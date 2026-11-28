import React from 'react';
import { ShoppingBag, Heart, Search, Menu, X, Sliders, ShieldCheck, Shirt } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  toggleCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  activeTab,
  setActiveTab,
  toggleCart
}) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    setMobileOpen(false);
  };

  return (
    <>
      <div id="scrollProgress" style={{ width: '0%' }} />
      <header className="navbar">
        <div className="container nav-container">
          {/* Logo */}
          <a href="#" className="brand-logo" onClick={() => handleTabClick('store')}>
            <span className="logo-mark">A</span>
            <span>ATELIER LUXE</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="nav-links">
            <button
              className={`nav-link ${activeTab === 'store' ? 'active' : ''}`}
              onClick={() => handleTabClick('store')}
            >
              Collection
            </button>
            <button
              className={`nav-link ${activeTab === 'outfit' ? 'active' : ''}`}
              onClick={() => handleTabClick('outfit')}
            >
              Lookbook Studio
            </button>
            <button
              className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => handleTabClick('orders')}
            >
              Order Tracker
            </button>
            <button
              className={`nav-link ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => handleTabClick('admin')}
            >
              POS & Stock Hub
            </button>
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            <button className="icon-btn" title="Wishlist">
              <Heart />
              {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
            </button>
            
            <button className="icon-btn" onClick={toggleCart} title="Cart">
              <ShoppingBag />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>

            <button
              className="icon-btn mobile-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>NAVIGATION</span>
            <button className="icon-btn" onClick={() => setMobileOpen(false)}>
              <X />
            </button>
          </div>

          <button
            className={`nav-link ${activeTab === 'store' ? 'active' : ''}`}
            onClick={() => handleTabClick('store')}
            style={{ textAlign: 'left', fontSize: '1.1rem', padding: '12px 0' }}
          >
            Collection Store
          </button>
          <button
            className={`nav-link ${activeTab === 'outfit' ? 'active' : ''}`}
            onClick={() => handleTabClick('outfit')}
            style={{ textAlign: 'left', fontSize: '1.1rem', padding: '12px 0' }}
          >
            Outfit Studio
          </button>
          <button
            className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => handleTabClick('orders')}
            style={{ textAlign: 'left', fontSize: '1.1rem', padding: '12px 0' }}
          >
            Track Order
          </button>
          <button
            className={`nav-link ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => handleTabClick('admin')}
            style={{ textAlign: 'left', fontSize: '1.1rem', padding: '12px 0' }}
          >
            Stock & Inventory POS
          </button>
        </div>
      </div>
    </>
  );
};