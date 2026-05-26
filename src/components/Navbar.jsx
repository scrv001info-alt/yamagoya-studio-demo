import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mic2 } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <NavLink to="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
          <Mic2 size={32} color="var(--accent-color)" />
          山小屋スタジオ
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>ホーム</NavLink>
          <NavLink to="/studio">スタジオについて</NavLink>
          <NavLink to="/equipment">機材・環境</NavLink>
          <NavLink to="/pricing">料金表</NavLink>
          <NavLink to="/terms">利用規約</NavLink>
          <NavLink to="/booking" className="btn btn-primary" style={{ padding: '0.5rem 1rem', color: '#fff' }}>予約・お問い合わせ</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
