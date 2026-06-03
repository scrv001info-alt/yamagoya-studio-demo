import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { defaultEquipmentData } from '../../data/defaultData';
import { Save, Plus, Trash2, GripVertical } from 'lucide-react';

const EquipmentAdmin = () => {
  const [savedData, setSavedData] = useLocalStorage('studio_equipment', defaultEquipmentData);
  
  const [categories, setCategories] = useState(() => {
    return Object.entries(savedData).map(([key, items]) => ({
      name: key,
      items: [...items]
    }));
  });
  const [success, setSuccess] = useState(false);

  const handleCategoryNameChange = (index, newName) => {
    const newCategories = [...categories];
    newCategories[index].name = newName;
    setCategories(newCategories);
    setSuccess(false);
  };

  const handleItemChange = (catIndex, itemIndex, newValue) => {
    const newCategories = [...categories];
    newCategories[catIndex].items[itemIndex] = newValue;
    setCategories(newCategories);
    setSuccess(false);
  };

  const addCategory = () => {
    setCategories([...categories, { name: '新しいカテゴリー', items: [''] }]);
    setSuccess(false);
  };

  const removeCategory = (index) => {
    if(window.confirm('このカテゴリーと中の機材をすべて削除してもよろしいですか？')) {
      setCategories(categories.filter((_, i) => i !== index));
      setSuccess(false);
    }
  };

  const addItem = (catIndex) => {
    const newCategories = [...categories];
    newCategories[catIndex].items.push('');
    setCategories(newCategories);
    setSuccess(false);
  };

  const removeItem = (catIndex, itemIndex) => {
    const newCategories = [...categories];
    newCategories[catIndex].items = newCategories[catIndex].items.filter((_, i) => i !== itemIndex);
    setCategories(newCategories);
    setSuccess(false);
  };

  const handleSave = () => {
    const newSavedData = {};
    categories.forEach(cat => {
      if (cat.name.trim() !== '') {
        newSavedData[cat.name] = cat.items.filter(item => item.trim() !== '');
      }
    });
    setSavedData(newSavedData);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('本当に初期データに戻してもよろしいですか？（未保存の編集内容も消えます）')) {
      const resetCats = Object.entries(defaultEquipmentData).map(([key, items]) => ({
        name: key,
        items: [...items]
      }));
      setCategories(resetCats);
      setSavedData(defaultEquipmentData);
      setSuccess(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>機材リスト管理</h1>
          <p style={{ color: 'var(--text-secondary)' }}>カテゴリーごとに機材を追加・編集できます。空欄の機材は保存時に自動で削除されます。</p>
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
        {categories.map((cat, catIndex) => (
          <div key={catIndex} className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '1rem', flexWrap: 'wrap' }}>
              <input 
                type="text" 
                className="form-control" 
                value={cat.name} 
                onChange={(e) => handleCategoryNameChange(catIndex, e.target.value)}
                style={{ fontSize: '1.25rem', padding: '0.5rem', backgroundColor: 'var(--surface-light)', flex: 1 }}
                placeholder="カテゴリー名（例：Microphones）"
              />
              <button onClick={() => removeCategory(catIndex)} className="btn btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444', padding: '0.5rem', minHeight: 'auto', flexShrink: 0 }} title="カテゴリーを削除">
                <Trash2 size={20} /> 削除
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1rem' }}>
              {cat.items.map((item, itemIndex) => (
                <div key={itemIndex} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <GripVertical size={16} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
                  <input 
                    type="text" 
                    className="form-control" 
                    value={item} 
                    onChange={(e) => handleItemChange(catIndex, itemIndex, e.target.value)}
                    placeholder="機材名・型番などを入力"
                    style={{ flex: 1, padding: '0.5rem' }}
                  />
                  <button onClick={() => removeItem(catIndex, itemIndex)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.25rem', flexShrink: 0 }}>
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
              
              <button 
                onClick={() => addItem(catIndex)} 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'none', border: 'none', color: 'var(--accent-alt)', fontWeight: 'bold', cursor: 'pointer', marginTop: '0.5rem', padding: '0.5rem', alignSelf: 'flex-start' }}
              >
                <Plus size={18} /> このカテゴリーに機材を追加
              </button>
            </div>
          </div>
        ))}
        
        <button onClick={addCategory} className="btn btn-outline" style={{ borderStyle: 'dashed', borderWidth: '3px', padding: '1.5rem', justifyContent: 'center' }}>
          <Plus size={24} /> 新しいカテゴリーを追加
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

export default EquipmentAdmin;
