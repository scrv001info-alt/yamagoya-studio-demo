import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Link as LinkIcon } from 'lucide-react';
import Carousel from '../components/Carousel';
import CTA from '../components/CTA';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { defaultEngineersData } from '../data/defaultData';

const EngineersList = () => {
  const [engineersData] = useLocalStorage('studio_engineers_v6', defaultEngineersData);
  const [filterRole, setFilterRole] = useState('all'); // 'all', 'rec', 'mix'

  const filteredEngineers = engineersData.filter(eng => {
    if (filterRole === 'all') return true;
    return eng.roles.includes(filterRole);
  });

  return (
    <div className="animate-fade-in section">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>提携エンジニア</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.2rem' }}>
          山小屋スタジオでは、それぞれ得意分野を持つ複数のエンジニアと提携しております。<br />
          お客様のご要望やジャンルに合わせて最適なエンジニアが担当いたします。
        </p>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setFilterRole('all')}
            className={`btn ${filterRole === 'all' ? 'btn-primary' : 'btn-outline'}`}
            style={{ padding: '0.5rem 1.5rem', borderRadius: '20px', minHeight: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Filter size={16} /> すべて
          </button>
          <button 
            onClick={() => setFilterRole('rec')}
            className={`btn ${filterRole === 'rec' ? 'btn-primary' : 'btn-outline'}`}
            style={{ padding: '0.5rem 1.5rem', borderRadius: '20px', minHeight: 'auto' }}
          >
            レコーディング対応
          </button>
          <button 
            onClick={() => setFilterRole('mix')}
            className={`btn ${filterRole === 'mix' ? 'btn-primary' : 'btn-outline'}`}
            style={{ padding: '0.5rem 1.5rem', borderRadius: '20px', minHeight: 'auto' }}
          >
            Mix / マスタリング対応
          </button>
        </div>
        
        <Carousel style={{ marginBottom: '5rem' }}>
          {filteredEngineers.map(eng => (
            <div key={eng.id} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#e2e8f0', marginBottom: '1rem', backgroundImage: eng.imageUrl ? `url(${eng.imageUrl})` : 'none', backgroundSize: 'cover' }}></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>{eng.name}</h3>

              </div>
              
              {/* Tags Section */}
              {eng.tags && eng.tags.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '1rem' }}>
                  {eng.tags.map(tag => (
                    <span key={tag} style={{ backgroundColor: 'var(--surface-color)', color: 'var(--accent-color)', fontSize: '0.75rem', padding: '0.2rem 0.75rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {eng.roles.includes('rec') && (
                  <div style={{ display: 'inline-block', backgroundColor: '#3b82f6', color: '#fff', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', boxShadow: '2px 2px 0px rgba(15, 23, 42, 0.15)' }}>
                    レコーディング
                  </div>
                )}
                {eng.roles.includes('mix') && (
                  <div style={{ display: 'inline-block', backgroundColor: '#10b981', color: '#fff', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', boxShadow: '2px 2px 0px rgba(15, 23, 42, 0.15)' }}>
                    Mix / マスタリング
                  </div>
                )}
              </div>
              


              <Link 
                to={`/engineer/${eng.id}`} 
                className="btn btn-outline" 
                style={{ marginTop: '1.5rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.5rem', fontSize: '0.9rem', textDecoration: 'none' }}
              >
                詳細プロフィールを見る
              </Link>
            </div>
          ))}
        </Carousel>
      </div>
      <CTA />
    </div>
  );
};

export default EngineersList;
