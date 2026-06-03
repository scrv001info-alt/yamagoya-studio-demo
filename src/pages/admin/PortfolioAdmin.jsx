import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { defaultPortfolioData } from '../../data/defaultData';
import { Save, Plus, Trash2, Check } from 'lucide-react';

const PortfolioAdmin = () => {
  const [savedData, setSavedData] = useLocalStorage('studio_portfolio', defaultPortfolioData);
  
  const [portfolios, setPortfolios] = useState(() => {
    return savedData.map(item => ({ 
      ...item, 
      roles: Array.isArray(item.roles) ? [...item.roles] : item.roles.split(' / ') 
    }));
  });
  const [success, setSuccess] = useState(false);

  const roleOptions = [
    "Vocal Rec", "Band Rec", "Pitch Edit", "Mix", "Mastering", "Arrange"
  ];

  const handleRoleToggle = (index, role) => {
    const newPortfolios = [...portfolios];
    const currentRoles = Array.isArray(newPortfolios[index].roles) ? newPortfolios[index].roles : [];
    if (currentRoles.includes(role)) {
      newPortfolios[index].roles = currentRoles.filter(r => r !== role);
    } else {
      newPortfolios[index].roles = [...currentRoles, role];
    }
    setPortfolios(newPortfolios);
    setSuccess(false);
  };

  const handleItemChange = (index, field, value) => {
    const newPortfolios = [...portfolios];
    newPortfolios[index][field] = value;
    setPortfolios(newPortfolios);
    setSuccess(false);
  };

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      title: '新しい実績',
      roles: [],
      embedCode: ''
    };
    setPortfolios([...portfolios, newItem]);
    setSuccess(false);
  };

  const removeItem = (index) => {
    if(window.confirm('この実績を削除してもよろしいですか？')) {
      setPortfolios(portfolios.filter((_, i) => i !== index));
      setSuccess(false);
    }
  };

  const handleSave = () => {
    setSavedData(portfolios);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('本当に初期データに戻してもよろしいですか？（未保存の編集内容も消えます）')) {
      const resetItems = defaultPortfolioData.map(item => ({ ...item, roles: [...item.roles] }));
      setPortfolios(resetItems);
      setSavedData(defaultPortfolioData);
      setSuccess(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>サウンドサンプル・実績管理</h1>
          <p style={{ color: 'var(--text-secondary)' }}>トップページに表示される実績を追加・編集できます。</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={handleReset} className="btn btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444', padding: '0.5rem 1rem', minHeight: 'auto' }}>
            初期データに戻す
          </button>
          <button onClick={handleSave} className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', minHeight: 'auto' }}>
            <Save size={20} /> 保存する
          </button>
        </div>
      </div>

      {success && (
        <div style={{ padding: '1rem', backgroundColor: '#dcfce3', color: '#166534', borderRadius: '8px', marginBottom: '2rem', fontWeight: 'bold' }}>
          ✨ 保存が完了し、サイトに反映されました！
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {portfolios.map((item, index) => (
          <div key={item.id} className="card" style={{ padding: '1.5rem', position: 'relative' }}>
            <button 
              onClick={() => removeItem(index)} 
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
              title="実績を削除"
            >
              <Trash2 size={24} />
            </button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '80%' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>タイトル (例: 〇〇様 - 「歌ってみた」カバー)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={item.title} 
                  onChange={(e) => handleItemChange(index, 'title', e.target.value)}
                  style={{ width: '100%' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>担当業務 (複数選択可)</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {roleOptions.map(role => {
                    const isSelected = Array.isArray(item.roles) && item.roles.includes(role);
                    return (
                      <button
                        key={role}
                        onClick={() => handleRoleToggle(index, role)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          background: isSelected ? 'var(--accent-color)' : '#f3f4f6',
                          color: isSelected ? '#ffffff' : '#6b7280',
                          border: `2px solid ${isSelected ? 'var(--accent-color)' : '#d1d5db'}`,
                          padding: '0.4rem 0.9rem',
                          borderRadius: '20px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: 'bold',
                          transition: 'all 0.2s ease',
                          boxShadow: isSelected ? '2px 2px 0px rgba(69, 26, 3, 0.2)' : 'none',
                          transform: isSelected ? 'translateY(-1px)' : 'none'
                        }}
                      >
                        {isSelected && <Check size={16} strokeWidth={3} />}
                        {role}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>YouTube埋め込みURL (src部分)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={item.embedCode} 
                  onChange={(e) => handleItemChange(index, 'embedCode', e.target.value)}
                  placeholder="https://www.youtube.com/embed/..."
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          </div>
        ))}
        
        <button onClick={addItem} className="btn btn-outline" style={{ borderStyle: 'dashed', borderWidth: '3px', padding: '1.5rem', justifyContent: 'center' }}>
          <Plus size={24} /> 新しい実績を追加
        </button>
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
         <button onClick={handleSave} className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
            <Save size={20} /> 内容を保存してサイトに反映
          </button>
      </div>
    </div>
  );
};

export default PortfolioAdmin;
