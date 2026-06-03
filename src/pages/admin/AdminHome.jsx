import React from 'react';
import { Link } from 'react-router-dom';
import { Mic2, Music, Users, Calendar, FileText } from 'lucide-react';

const AdminHome = () => {
  return (
    <div className="animate-fade-in">
      <h1 style={{ marginBottom: '1rem', fontSize: '1.8rem' }}>管理ダッシュボード</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
        ようこそ。ここではホームページの各コンテンツを編集・管理できます。<br/>
        編集したい項目を下から選んでください。
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        <Link to="/admin/bookings" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'none'}>
          <Calendar size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>予約・依頼管理</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>お客様からの予約リクエストやお問い合わせを確認します。</p>
        </Link>

        <Link to="/admin/equipment" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'none'}>
          <Mic2 size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>機材リスト管理</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>スタジオの機材一覧を追加・編集します。</p>
        </Link>

        <Link to="/admin/portfolio" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'none'}>
          <Music size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>実績・サンプル管理</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>トップページに表示するYouTubeやSoundCloudの実績を追加します。</p>
        </Link>

        <Link to="/admin/engineers" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'none'}>
          <Users size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>提携エンジニア管理</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>提携エンジニアのプロフィールや指名料を編集します。</p>
        </Link>

        <Link to="/admin/pricing" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'none'}>
          <FileText size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>料金表管理</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>スタジオ利用料金やオプション価格などを編集します。</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminHome;
