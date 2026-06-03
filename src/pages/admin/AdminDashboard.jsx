import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Calendar as CalendarIcon, Users, Settings, List } from 'lucide-react';
import EngineerAdmin from './EngineerAdmin';
import RoutingSimulationAdmin from './RoutingSimulationAdmin';
import RequestAdmin from './RequestAdmin';
import StudioCalendarAdmin from './StudioCalendarAdmin';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('requests');

  const handleLogout = () => {
    navigate('/partner/login');
  };

  const getTabStyle = (isActive) => ({
    display: 'flex', alignItems: 'center', gap: '0.5rem',
    padding: '1rem 0.5rem',
    borderBottom: isActive ? '3px solid var(--accent-color)' : '3px solid transparent',
    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
    fontWeight: isActive ? 'bold' : 'normal',
    backgroundColor: 'transparent',
    borderTop: 'none', borderLeft: 'none', borderRight: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s'
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      
      {/* User Info Bar */}
      <div style={{ backgroundColor: 'var(--surface-color)', borderBottom: '1px solid var(--border-color)', padding: '0.5rem 2rem', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>しんしゃん さん</span>
        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.2rem 0.8rem', fontSize: '0.8rem' }}>
          <LogOut size={14} style={{ marginRight: '0.25rem', display: 'inline' }} /> ログアウト
        </button>
      </div>

      {/* Sub Navigation (Sticky) */}
      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: '70px', zIndex: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="tabs-container" style={{ display: 'flex', gap: '2rem', overflowX: 'auto' }}>
            <button onClick={() => setActiveTab('requests')} style={getTabStyle(activeTab === 'requests')}>
              <List size={18} /> 依頼管理
            </button>
            <button onClick={() => setActiveTab('calendar')} style={getTabStyle(activeTab === 'calendar')}>
              <CalendarIcon size={18} /> カレンダー・定休管理
            </button>
            <button onClick={() => setActiveTab('engineers')} style={getTabStyle(activeTab === 'engineers')}>
              <Users size={18} /> 提携エンジニア管理
            </button>
            <button onClick={() => setActiveTab('routing')} style={getTabStyle(activeTab === 'routing')}>
              <Settings size={18} /> ルーティングテスト
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="admin-main-content" style={{ flex: 1, padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {activeTab === 'requests' && <RequestAdmin />}
          {activeTab === 'calendar' && <StudioCalendarAdmin />}
          {activeTab === 'engineers' && <EngineerAdmin />}
          {activeTab === 'routing' && <RoutingSimulationAdmin />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
