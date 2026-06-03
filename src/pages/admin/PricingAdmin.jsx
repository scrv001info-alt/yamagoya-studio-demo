import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { defaultPricingData } from '../../data/defaultData';
import { Save, Plus, Trash2 } from 'lucide-react';

const PricingAdmin = () => {
  const [savedData, setSavedData] = useLocalStorage('studio_pricing', defaultPricingData);
  const [formData, setFormData] = useState(savedData);
  const [success, setSuccess] = useState(false);

  const handleBasePriceChange = (e) => {
    setFormData({ ...formData, basePrice: parseInt(e.target.value) || 0 });
    setSuccess(false);
  };

  const handlePackChange = (index, field, value) => {
    const newPacks = [...formData.packs];
    newPacks[index][field] = field === 'price' ? (parseInt(value) || 0) : value;
    setFormData({ ...formData, packs: newPacks });
    setSuccess(false);
  };

  const addPack = () => {
    setFormData({
      ...formData,
      packs: [...formData.packs, { name: '', price: 0, desc: '' }]
    });
    setSuccess(false);
  };

  const removePack = (index) => {
    if(window.confirm('このプランを削除してもよろしいですか？')) {
      const newPacks = formData.packs.filter((_, i) => i !== index);
      setFormData({ ...formData, packs: newPacks });
      setSuccess(false);
    }
  };

  const handleSave = () => {
    setSavedData(formData);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('本当に初期データに戻してもよろしいですか？（未保存の編集内容は消えます）')) {
      setFormData(defaultPricingData);
      setSavedData(defaultPricingData);
      setSuccess(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>料金表管理</h1>
          <p style={{ color: 'var(--text-secondary)' }}>各項目を入力して保存するだけでサイトに反映されます。</p>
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

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>基本料金（1時間あたり）</h2>
        <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: 0 }}>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>¥</span>
          <input 
            type="number" 
            className="form-control" 
            value={formData.basePrice} 
            onChange={handleBasePriceChange}
            style={{ maxWidth: '200px', fontSize: '1.5rem' }}
          />
          <span style={{ color: 'var(--text-secondary)' }}>(税込)</span>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>長時間パック割</h2>
          <button onClick={addPack} className="btn btn-primary" style={{ padding: '0.5rem 1rem', minHeight: 'auto', fontSize: '0.9rem' }}>
            <Plus size={16} /> 新しいプランを追加
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {formData.packs.map((pack, index) => (
            <div key={index} style={{ padding: '1.5rem', border: '2px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--surface-light)', position: 'relative' }}>
              <button 
                onClick={() => removePack(index)}
                style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 'bold' }}
              >
                <Trash2 size={18} /> 削除
              </button>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem', paddingRight: '5rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" style={{ fontSize: '0.9rem' }}>プラン名</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={pack.name} 
                    onChange={(e) => handlePackChange(index, 'name', e.target.value)}
                    placeholder="例: 4時間パック"
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" style={{ fontSize: '0.9rem' }}>料金 (¥)</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    value={pack.price} 
                    onChange={(e) => handlePackChange(index, 'price', e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ fontSize: '0.9rem' }}>内容・おすすめ</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={pack.desc} 
                  onChange={(e) => handlePackChange(index, 'desc', e.target.value)}
                  placeholder="例: バンド録音や複数曲の歌録りに最適"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
         <button onClick={handleSave} className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
            <Save size={20} /> 内容を保存してサイトに反映
          </button>
      </div>
    </div>
  );
};

export default PricingAdmin;
