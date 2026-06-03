import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { defaultEngineersData, PRESET_TAGS } from '../../data/defaultData';
import { Save, Plus, Trash2, User, Tag, Image as ImageIcon, Briefcase, FileText, Check, Lock, Unlock } from 'lucide-react';

const EngineerAdmin = () => {
  const [savedData, setSavedData] = useLocalStorage('studio_engineers_v6', defaultEngineersData);
  
  const [engineers, setEngineers] = useState(() => {
    return savedData.map(item => ({ ...item, roles: [...item.roles] }));
  });
  const [success, setSuccess] = useState(false);
  
  const [selectedId, setSelectedId] = useState(engineers.length > 0 ? engineers[0].id : null);
  const [unlockedPricingIds, setUnlockedPricingIds] = useState([]);

  const togglePricingUnlock = (id) => {
    if(window.confirm('本当にロックを解除しますか？\n※クリエイターの料金設定を上書きすることになります。通常は触らないでください。')) {
      setUnlockedPricingIds(prev => 
        prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      );
    }
  };

  const handleTextareaRef = (el) => {
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  };

  const handleItemChange = (index, field, value) => {
    const newEngineers = [...engineers];
    newEngineers[index][field] = value;
    setEngineers(newEngineers);
    setSuccess(false);
  };

  const handlePricingChange = (index, planKey, field, value) => {
    const newEngineers = [...engineers];
    if (!newEngineers[index].pricing) {
      newEngineers[index].pricing = {
        standard: { name: "スタンダードプラン", price: 10000, enabled: false },
        oneChorus: { name: "ワンコーラスプラン", price: 6000, enabled: false },
        shortVideo: { name: "ショート動画用プラン", price: 4000, enabled: false },
        options: []
      };
    }
    newEngineers[index].pricing[planKey][field] = value;
    setEngineers(newEngineers);
    setSuccess(false);
  };

  const handleImageUpload = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newEngineers = [...engineers];
        newEngineers[index].imageUrl = reader.result;
        setEngineers(newEngineers);
        setSuccess(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRoleToggle = (index, role) => {
    const newEngineers = [...engineers];
    const roles = newEngineers[index].roles;
    if (roles.includes(role)) {
      newEngineers[index].roles = roles.filter(r => r !== role);
    } else {
      newEngineers[index].roles.push(role);
    }
    setEngineers(newEngineers);
    setSuccess(false);
  };

  const addItem = () => {
    const newItemId = Date.now();
    const newItem = {
      id: newItemId,
      name: '新規エンジニア',
      roles: [],
      description: '',
      imageUrl: '',
      tags: [],
      deliveryTime: ''
    };
    setEngineers([...engineers, newItem]);
    setSelectedId(newItemId);
    setSuccess(false);
  };

  const removeItem = (index) => {
    if(window.confirm('このエンジニアを削除してもよろしいですか？')) {
      const idToRemove = engineers[index].id;
      const newEngs = engineers.filter((_, i) => i !== index);
      setEngineers(newEngs);
      if (selectedId === idToRemove) {
        setSelectedId(newEngs.length > 0 ? newEngs[0].id : null);
      }
      setSuccess(false);
    }
  };

  const handleSave = () => {
    setSavedData(engineers);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('本当に初期データに戻してもよろしいですか？（未保存の編集内容も消えます）')) {
      const resetItems = defaultEngineersData.map(item => ({ ...item, roles: [...item.roles] }));
      setEngineers(resetItems);
      setSavedData(resetItems);
      if (resetItems.length > 0) setSelectedId(resetItems[0].id);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const selectedIndex = engineers.findIndex(e => e.id === selectedId);
  const selectedEngineer = selectedIndex >= 0 ? engineers[selectedIndex] : null;

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User color="var(--accent-color)" /> 提携エンジニア管理
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>提携エンジニアの情報を管理します。</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={handleReset} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            初期データに戻す
          </button>
          <button onClick={handleSave} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Save size={20} />
            保存する
          </button>
        </div>
      </div>

      {success && (
        <div style={{ padding: '1rem', backgroundColor: '#dcfce3', color: '#166534', borderRadius: '8px', marginBottom: '2rem', fontWeight: 'bold' }}>
          保存が完了し、サイトに反映されました！
        </div>
      )}

      {/* 2-Column Master-Detail Layout */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        
        {/* Left Column: Engineer List */}
        <div className="card" style={{ flex: '1 1 350px', maxWidth: '400px', minWidth: '300px', padding: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {engineers.map((item) => (
              <button 
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', 
                  backgroundColor: selectedId === item.id ? 'var(--surface-light)' : 'transparent',
                  border: selectedId === item.id ? '2px solid var(--accent-color)' : '2px solid transparent',
                  borderBottom: selectedId !== item.id ? '1px solid var(--border-color)' : '2px solid var(--accent-color)',
                  borderRadius: '8px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s'
                }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--surface-color)', backgroundImage: `url(${item.imageUrl})`, backgroundSize: 'cover', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {!item.imageUrl && <User size={20} color="var(--text-secondary)" />}
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontWeight: 'bold', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name || '(名前なし)'}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {item.roles.map(r => r === 'rec' ? 'Rec' : 'Mix').join(', ')}
                  </div>
                </div>
              </button>
            ))}
            
            <button onClick={addItem} className="btn btn-outline" style={{ marginTop: '1rem', borderStyle: 'dashed', padding: '1rem', justifyContent: 'center' }}>
              <Plus size={20} /> 新規追加
            </button>
          </div>
        </div>

        {/* Right Column: Engineer Details Form */}
        {selectedEngineer ? (
          <div className="card" style={{ flex: 1, padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '1rem' }}>
              <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User color="var(--accent-color)" /> {selectedEngineer.name} の編集
              </h2>
              <button onClick={() => removeItem(selectedIndex)} className="btn btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444', padding: '0.5rem 1rem' }}>
                <Trash2 size={18} /> 削除
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              
              {/* Basic Info Section (2 cols inside) */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                    <User size={16} /> 名前
                  </label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={selectedEngineer.name} 
                    onChange={(e) => handleItemChange(selectedIndex, 'name', e.target.value)}
                    style={{ maxWidth: '400px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  <ImageIcon size={16} /> 写真・画像アップロード
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--surface-color)', border: '2px solid var(--border-color)', backgroundImage: `url(${selectedEngineer.imageUrl})`, backgroundSize: 'cover', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {!selectedEngineer.imageUrl && <ImageIcon size={30} color="var(--text-secondary)" />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => handleImageUpload(selectedIndex, e)}
                      className="form-control"
                      style={{ padding: '0.5rem', width: '100%', maxWidth: '400px' }}
                    />
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                      ※画像を直接選択してください。自動で保存用に変換されます。
                    </p>
                  </div>
                  {selectedEngineer.imageUrl && (
                    <button onClick={() => handleItemChange(selectedIndex, 'imageUrl', '')} className="btn btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444' }}>
                      クリア
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  <Briefcase size={16} /> 対応業務（バッジ表示用）
                </label>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.5rem 1rem', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: selectedEngineer.roles.includes('rec') ? 'var(--surface-light)' : 'transparent' }}>
                    <input type="checkbox" checked={selectedEngineer.roles.includes('rec')} onChange={() => handleRoleToggle(selectedIndex, 'rec')} style={{ width: '18px', height: '18px', accentColor: 'var(--accent-color)' }} />
                    レコーディング対応
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.5rem 1rem', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: selectedEngineer.roles.includes('mix') ? 'var(--surface-light)' : 'transparent' }}>
                    <input type="checkbox" checked={selectedEngineer.roles.includes('mix')} onChange={() => handleRoleToggle(selectedIndex, 'mix')} style={{ width: '18px', height: '18px', accentColor: 'var(--accent-color)' }} />
                    Mix / マスタリング対応
                  </label>
                </div>
              </div>

              {/* Skills and Delivery */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <label className="form-label" style={{ marginBottom: '0.25rem', display: 'block', fontWeight: 'bold' }}>ジャンルタグ</label>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>得意なジャンルを選択してください。（最大5つ）</p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {PRESET_TAGS.map(tag => {
                      const isSelected = (selectedEngineer.tags || []).includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            const currentTags = selectedEngineer.tags || [];
                            if (isSelected) {
                              handleItemChange(selectedIndex, 'tags', currentTags.filter(t => t !== tag));
                            } else {
                              if (currentTags.length >= 5) {
                                alert('タグは最大5つまで選択できます。');
                                return;
                              }
                              handleItemChange(selectedIndex, 'tags', [...currentTags, tag]);
                            }
                          }}
                          style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '999px',
                            fontSize: '0.85rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            border: isSelected ? '2px solid var(--accent-color)' : '2px solid var(--border-color)',
                            backgroundColor: isSelected ? 'var(--accent-color)' : 'var(--surface-color)',
                            color: isSelected ? '#fff' : 'var(--text-primary)',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>納期の目安</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={selectedEngineer.deliveryTime || ''} 
                    onChange={(e) => handleItemChange(selectedIndex, 'deliveryTime', e.target.value)}
                    placeholder="例: 通常7日以内"
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  <FileText size={16} /> プロフィール・紹介文
                </label>
                <textarea 
                  ref={handleTextareaRef}
                  className="form-control" 
                  value={selectedEngineer.description} 
                  onChange={(e) => {
                    handleItemChange(selectedIndex, 'description', e.target.value);
                    e.target.style.height = 'auto';
                    e.target.style.height = e.target.scrollHeight + 'px';
                  }}
                  rows={4}
                  style={{ width: '100%', resize: 'none', overflow: 'hidden' }}
                />
              </div>

              {selectedEngineer.roles.includes('mix') && (
                <div style={{ 
                  backgroundColor: unlockedPricingIds.includes(selectedEngineer.id) ? '#fff' : 'var(--surface-color)', 
                  padding: '2rem', 
                  borderRadius: '12px', 
                  border: unlockedPricingIds.includes(selectedEngineer.id) ? '2px solid #ef4444' : '2px dashed var(--border-color)', 
                  marginTop: '1rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {!unlockedPricingIds.includes(selectedEngineer.id) && (
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(249, 250, 251, 0.5)', zIndex: 5, pointerEvents: 'none' }}></div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', position: 'relative', zIndex: 10 }}>
                    <div>
                      <h4 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: unlockedPricingIds.includes(selectedEngineer.id) ? '#ef4444' : 'var(--text-primary)' }}>
                        {unlockedPricingIds.includes(selectedEngineer.id) ? <Unlock size={20} /> : <Lock size={20} />}
                        クリエイターのMIX料金プラン（閲覧専用）
                      </h4>
                      <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        通常はクリエイター本人が管理する項目です。
                      </p>
                    </div>
                    {!unlockedPricingIds.includes(selectedEngineer.id) ? (
                      <button onClick={() => togglePricingUnlock(selectedEngineer.id)} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderColor: '#ef4444', color: '#ef4444', fontWeight: 'bold' }}>
                        <Unlock size={16} /> 緊急編集ロック解除
                      </button>
                    ) : (
                      <button onClick={() => setUnlockedPricingIds(prev => prev.filter(id => id !== selectedEngineer.id))} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#374151' }}>
                        <Lock size={16} /> ロックして保護する
                      </button>
                    )}
                  </div>
                  
                  {unlockedPricingIds.includes(selectedEngineer.id) && (
                    <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#fef2f2', color: '#b91c1c', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 'bold', border: '1px solid #fca5a5' }}>
                      ⚠️ 緊急編集モード：ここでの変更はクリエイター側のプラン設定を直接上書きします。慎重に操作してください。
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', zIndex: 10 }}>
                    {['standard', 'oneChorus', 'shortVideo'].map(planKey => (
                      <div key={planKey} style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: selectedEngineer.pricing?.[planKey]?.enabled ? 1 : 0.4 }}>
                        <div style={{ width: '150px', fontWeight: 'bold' }}>
                          {planKey === 'standard' ? 'スタンダード' : planKey === 'oneChorus' ? 'ワンコーラス' : 'ショート動画'}
                        </div>
                        <input 
                          type="number"
                          className="form-control"
                          value={selectedEngineer.pricing?.[planKey]?.price || 0}
                          onChange={(e) => handlePricingChange(selectedIndex, planKey, 'price', parseInt(e.target.value, 10) || 0)}
                          disabled={!unlockedPricingIds.includes(selectedEngineer.id)}
                          style={{ width: '140px', textAlign: 'right', fontWeight: 'bold', backgroundColor: unlockedPricingIds.includes(selectedEngineer.id) ? '#fff' : 'var(--surface-color)' }}
                        />
                        <span style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>円</span>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '2rem', cursor: unlockedPricingIds.includes(selectedEngineer.id) ? 'pointer' : 'default' }}>
                          <input 
                            type="checkbox"
                            checked={selectedEngineer.pricing?.[planKey]?.enabled || false}
                            onChange={(e) => handlePricingChange(selectedIndex, planKey, 'enabled', e.target.checked)}
                            disabled={!unlockedPricingIds.includes(selectedEngineer.id)}
                            style={{ width: '20px', height: '20px', accentColor: 'var(--accent-color)', cursor: unlockedPricingIds.includes(selectedEngineer.id) ? 'pointer' : 'default' }}
                          />
                          <span style={{ fontWeight: 'bold', color: selectedEngineer.pricing?.[planKey]?.enabled ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                            {selectedEngineer.pricing?.[planKey]?.enabled ? '有効' : '無効'}
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', backgroundColor: 'var(--surface-color)', borderRadius: '8px', border: '2px dashed var(--border-color)', minHeight: '400px' }}>
            エンジニアを選択してください
          </div>
        )}
      </div>

    </div>
  );
};

export default EngineerAdmin;
