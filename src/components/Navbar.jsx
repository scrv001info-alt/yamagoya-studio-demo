import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Mic2, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  const handleHomeClick = () => {
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/admin') || location.pathname.startsWith('/partner');

  return (
    <nav className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <NavLink to="/" className="logo" onClick={handleHomeClick} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)', zIndex: 110 }}>
          <Mic2 size={32} color="var(--accent-color)" />
          山小屋スタジオ
        </NavLink>

        {!isDashboard && (
          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        )}

        {!isDashboard && (
          <div className={`nav-links ${isOpen ? 'open' : ''}`}>
            <NavLink to="/" end onClick={handleHomeClick}>ホーム</NavLink>
            <NavLink to="/studio" onClick={closeMenu}>スタジオについて</NavLink>
            <NavLink to="/access" onClick={closeMenu}>アクセス</NavLink>
            <NavLink to="/equipment" onClick={closeMenu}>機材・環境</NavLink>
            <NavLink to="/pricing" onClick={closeMenu}>通常プラン</NavLink>
            <NavLink to="/light-plan" onClick={closeMenu} style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>ライトプラン(VTuber向)</NavLink>
            <NavLink to="/booking" className="btn btn-primary" onClick={closeMenu} style={{ color: '#fff', padding: '0.5rem 1rem', fontSize: '0.95rem' }}>予約・お問い合わせ</NavLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
