import React, { useState } from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import { Mic2, Calendar, Settings, FileText, Lock, Users, PlaySquare, GitMerge } from 'lucide-react';

const AdminLayout = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('パスワードが違います');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="section" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <form onSubmit={handleLogin} className="card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
          <Lock size={48} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
          <h2>管理画面ログイン</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>パスワードを入力してください（お試し版: admin123）</p>
          <div className="form-group">
            <input 
              type="password" 
              className="form-control" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="パスワード"
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>ログイン</button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-theme admin-layout-container" style={{ display: 'flex', minHeight: '80vh', backgroundColor: '#f9fafb', borderRadius: 'var(--radius)', overflow: 'hidden', border: '3px solid var(--border-color)', margin: '2rem', marginTop: '100px' }}>
      <aside className="admin-sidebar" style={{ width: '250px', backgroundColor: '#fff', borderRight: '3px solid var(--border-color)', padding: '2rem 1rem' }}>
        <Link to="/admin" className="admin-logo-link">
          <Mic2 size={24} />
          管理ダッシュボード
        </Link>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <NavLink to="/admin/bookings" style={({isActive}) => ({ padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 'bold', backgroundColor: isActive ? 'var(--accent-color)' : 'transparent', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' })}>
            <Calendar size={20} /> 予約・依頼管理
          </NavLink>
          <NavLink to="/admin/equipment" style={({isActive}) => ({ padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 'bold', backgroundColor: isActive ? 'var(--accent-color)' : 'transparent', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' })}>
            <Settings size={20} /> 機材リスト管理
          </NavLink>
          <NavLink to="/admin/portfolio" style={({isActive}) => ({ padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 'bold', backgroundColor: isActive ? 'var(--accent-color)' : 'transparent', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' })}>
            <PlaySquare size={20} /> 実績管理
          </NavLink>
          <NavLink to="/admin/engineers" style={({isActive}) => ({ padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 'bold', backgroundColor: isActive ? 'var(--accent-color)' : 'transparent', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' })}>
            <Users size={20} /> エンジニア管理
          </NavLink>
          <NavLink to="/admin/routing-simulator" style={({isActive}) => ({ padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 'bold', backgroundColor: isActive ? 'var(--accent-color)' : 'transparent', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' })}>
            <GitMerge size={20} /> 【自動アサイン検証】
          </NavLink>
          <NavLink to="/admin/pricing" style={({isActive}) => ({ padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 'bold', backgroundColor: isActive ? 'var(--accent-color)' : 'transparent', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' })}>
            <FileText size={20} /> 料金表管理
          </NavLink>
        </nav>
      </aside>
      <main className="admin-main" style={{ flex: 1, padding: '3rem', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
