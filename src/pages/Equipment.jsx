import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import CTA from '../components/CTA';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { defaultEquipmentData } from '../data/defaultData';

const Equipment = () => {
  const [equipmentData] = useLocalStorage('studio_equipment_v2', defaultEquipmentData);
  const [openCategories, setOpenCategories] = useState({});

  const toggleCategory = (category) => {
    setOpenCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  return (
    <div className="animate-fade-in section">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>機材・環境</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          妥協のない音作りのために厳選された、ハイエンドなアナログ機材と最新のデジタル環境。
        </p>

        <div style={{ height: '300px', borderRadius: 'var(--radius)', border: '3px solid var(--border-color)', backgroundImage: 'url("/images/equipment_bg.png")', backgroundSize: 'cover', backgroundPosition: 'center', marginBottom: '4rem', boxShadow: '6px 6px 0px rgba(69, 26, 3, 0.15)' }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {Object.entries(equipmentData).map(([category, items]) => (
            <div key={category} className="card interactive-card" style={{ padding: '0', overflow: 'hidden' }}>
              <button 
                onClick={() => toggleCategory(category)}
                style={{ 
                  width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '1.5rem 1.5rem', background: 'none', border: 'none',
                  fontSize: '1.25rem', fontWeight: 'bold', cursor: 'pointer',
                  color: 'var(--text-primary)', textAlign: 'left', minHeight: '48px'
                }}
              >
                {category}
                {openCategories[category] ? <ChevronUp size={24} style={{ flexShrink: 0 }} /> : <ChevronDown size={24} style={{ flexShrink: 0 }} />}
              </button>
              {openCategories[category] && (
                <div style={{ padding: '0 1.5rem 1.5rem 1.5rem' }}>
                  <ul style={{ listStyleType: 'none', color: 'var(--text-secondary)' }}>
                    {items.map((item, index) => {
                      const parts = item.split(': ');
                      const name = parts[0];
                      const desc = parts.length > 1 ? parts.slice(1).join(': ') : '';
                      return (
                        <li key={index} style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', fontSize: '1.05rem', marginBottom: '0.2rem' }}>{name}</span>
                          {desc && <span style={{ fontSize: '0.95rem' }}>{desc}</span>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <CTA />
    </div>
  );
};

export default Equipment;
