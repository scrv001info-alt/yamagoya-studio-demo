import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/admin') || location.pathname.startsWith('/partner');

  if (isDashboard) return null;

  return (
    <footer className="footer">
      <div className="container">
        <p style={{ marginBottom: '1rem', fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--text-primary)' }}>山小屋スタジオ</p>
        <p style={{ marginBottom: '2rem' }}>運営：光岡企画<br/>Mail: yamagoyastudio@gmail.com</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem', textAlign: 'left' }}>
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.2rem', fontSize: '1.1rem' }}>スタジオについて</h4>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><Link to="/" style={{ color: 'var(--text-secondary)' }}>ホーム</Link></li>
              <li><Link to="/studio" style={{ color: 'var(--text-secondary)' }}>スタジオについて</Link></li>
              <li><Link to="/engineers" style={{ color: 'var(--text-secondary)' }}>提携エンジニア</Link></li>
              <li><Link to="/equipment" style={{ color: 'var(--text-secondary)' }}>機材・環境</Link></li>
              <li><Link to="/pricing" style={{ color: 'var(--text-secondary)' }}>料金表</Link></li>
              <li><Link to="/access" style={{ color: 'var(--text-secondary)' }}>アクセス</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.2rem', fontSize: '1.1rem' }}>サポート</h4>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><Link to="/flow" style={{ color: 'var(--text-secondary)' }}>ご利用の流れ</Link></li>
              <li><Link to="/faq" style={{ color: 'var(--text-secondary)' }}>よくある質問 (FAQ)</Link></li>
              <li><Link to="/booking" style={{ color: 'var(--text-secondary)' }}>ご予約・お問い合わせ</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.2rem', fontSize: '1.1rem' }}>法的表記・その他</h4>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><Link to="/terms" style={{ color: 'var(--text-secondary)' }}>利用規約</Link></li>
              <li><Link to="/privacy" style={{ color: 'var(--text-secondary)' }}>プライバシーポリシー</Link></li>
              <li><Link to="/tokushoho" style={{ color: 'var(--text-secondary)' }}>特定商取引法に基づく表記</Link></li>
              <li><Link to="/partner/login" style={{ color: 'var(--text-secondary)' }}>【関係者専用】管理画面</Link></li>
            </ul>
          </div>
        </div>
        <div style={{ textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
          <p>&copy; {new Date().getFullYear()} 山小屋スタジオ / Mitsuoka Kikaku. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
