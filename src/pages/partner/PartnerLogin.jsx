import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Key, AlertCircle, User } from 'lucide-react';

const PartnerLogin = () => {
  const navigate = useNavigate();

  const handleLoginMock = (id) => {
    localStorage.setItem('loggedInEngineerId', id.toString());
    if (id === 4) {
      navigate('/admin/dashboard');
    } else {
      navigate('/partner/dashboard');
    }
  };

  const handleUnauthorizedMock = () => {
    alert("【デモ】このGoogleアカウントはシステムに登録されていません。\n事前にオーナーの承認（登録）が必要です。");
  };

  return (
    <div className="animate-fade-in section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ maxWidth: '500px', width: '100%', padding: '3rem 2rem', textAlign: 'center', margin: '0 1rem' }}>
        
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--surface-light)', marginBottom: '1.5rem', border: '3px dashed var(--accent-color)' }}>
          <Key size={36} color="var(--accent-color)" />
        </div>
        
        <h1 style={{ marginBottom: '1rem', fontSize: '1.8rem' }}>提携エンジニア ポータル</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.6 }}>
          こちらは山小屋スタジオと提携しているエンジニア専用のログイン画面です。<br/>
          ご自身のプロフィールやポートフォリオの編集が可能です。
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button 
            onClick={() => handleLoginMock(4)}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
              backgroundColor: 'var(--accent-color)', color: '#fff', border: 'none', padding: '1rem', borderRadius: '8px',
              fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s ease',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <User size={20} color="#fff" /> しんしゃん としてログイン (オーナー)
          </button>
          
          <div style={{ margin: '1rem 0', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
            <span style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#fff', padding: '0 1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>またはクリエイターとして</span>
          </div>

          <button 
            onClick={() => handleLoginMock(1)}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
              backgroundColor: '#fff', color: '#333', border: '2px solid #ddd', padding: '1rem', borderRadius: '8px',
              fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#fff'}
          >
            <User size={20} color="var(--accent-color)" /> しえん としてログイン (MIX専業)
          </button>

          <button 
            onClick={() => handleLoginMock(6)}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
              backgroundColor: '#fff', color: '#333', border: '2px solid #ddd', padding: '1rem', borderRadius: '8px',
              fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#fff'}
          >
            <User size={20} color="var(--accent-color)" /> 山内智博 としてログイン (REC & MIX兼業)
          </button>

          <button 
            onClick={() => handleLoginMock(3)}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
              backgroundColor: '#fff', color: '#333', border: '2px solid #ddd', padding: '1rem', borderRadius: '8px',
              fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#fff'}
          >
            <User size={20} color="var(--accent-color)" /> エンジニアB としてログイン (REC専業)
          </button>

          <button 
            onClick={handleUnauthorizedMock}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
              backgroundColor: 'transparent', color: 'var(--text-secondary)', border: 'none', padding: '1rem', borderRadius: '8px',
              fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline'
            }}
          >
            未登録アカウントの場合のデモを見る
          </button>
        </div>

        <div style={{ marginTop: '3rem', padding: '1.5rem', backgroundColor: '#fff3cd', color: '#856404', borderRadius: '8px', fontSize: '0.9rem', textAlign: 'left', display: 'flex', gap: '0.5rem' }}>
          <AlertCircle size={24} style={{ flexShrink: 0 }} />
          <div>
            <strong>※現在UIモックアップです</strong><br/>
            将来的にFirebase等を連携することで、本物のGoogleアカウント認証とデータベース連携が行われます。
          </div>
        </div>

      </div>
    </div>
  );
};

export default PartnerLogin;
