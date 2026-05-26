import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p style={{ marginBottom: '1rem', fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--text-primary)' }}>山小屋スタジオ</p>
        <p style={{ marginBottom: '2rem' }}>運営：光岡企画<br/>Mail: yamagoyastudio@gmail.com</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
          <Link to="/terms" style={{ color: 'var(--text-secondary)' }}>利用規約</Link>
          <Link to="/booking" style={{ color: 'var(--text-secondary)' }}>お問い合わせ</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} 山小屋スタジオ / Mitsuoka Kikaku. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
