import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, LogOut, Image as ImageIcon, MessageSquare, Tag, Clock, Play, Link as LinkIcon, Plus, Trash2, Check, Home, Bell, Calendar as CalendarIcon, List, X, User, Calendar, Mail, Phone, FileText } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { defaultEngineersData, defaultBookings } from '../../data/defaultData';

const PRESET_TAGS = [
  "ボーカルミックス", "ロック", "バラード", "ポップ", "EDM", "アニソン系",
  "ボカロ系", "R&B", "ジャズ", "クラシック", "ヒップホップ", "その他"
];

const PartnerDashboard = () => {
  const navigate = useNavigate();
  const loggedInId = parseInt(localStorage.getItem('loggedInEngineerId') || '1');
  const [engineers, setEngineers] = useLocalStorage('studio_engineers_v6', defaultEngineersData);
  const [bookings, setBookings] = useLocalStorage('studio_bookings', defaultBookings);
  const [myProfile, setMyProfile] = useState(engineers.find(e => e.id === loggedInId) || engineers[0]);
  const [success, setSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('bookings');
  const [selectedBooking, setSelectedBooking] = useState(null);

  const defaultEngineer = defaultEngineersData.find(e => e.id === myProfile.id);
  const portfolio = myProfile.portfolio || defaultEngineer?.portfolio || [];
  
  const pricing = myProfile.pricing || defaultEngineer?.pricing || {
    standard: { name: "スタンダードプラン", price: 0, enabled: false },
    oneChorus: { name: "ワンコーラスプラン", price: 0, enabled: false },
    shortVideo: { name: "ショート動画用プラン", price: 0, enabled: false },
    options: [{ name: "ボーカルガイド作成", price: 0, enabled: false }]
  };

  const textareaRef = useRef(null);

  // 初回マウント時にテキストエリアの高さを自動調整
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [activeTab]);

  const handleChange = (field, value) => {
    setMyProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleDescriptionChange = (e) => {
    handleChange('description', e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = e.target.scrollHeight + 'px';
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // ファイルサイズチェック (例: 2MB以下)
    if (file.size > 2 * 1024 * 1024) {
      alert('画像サイズは2MB以下にしてください。');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      handleChange('imageUrl', event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const toggleTag = (tag) => {
    const currentTags = myProfile.tags || [];
    if (currentTags.includes(tag)) {
      handleChange('tags', currentTags.filter(t => t !== tag));
    } else {
      if (currentTags.length >= 5) {
        alert('タグは最大5つまで選択できます。');
        return;
      }
      handleChange('tags', [...currentTags, tag]);
    }
  };

  const handleSave = () => {
    const updatedEngineers = engineers.map(e => e.id === myProfile.id ? myProfile : e);
    setEngineers(updatedEngineers);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleLogout = () => {
    navigate('/partner/login');
  };

  const addPortfolio = () => {
    handleChange('portfolio', [...portfolio, { id: Date.now(), title: '', url: '', notes: '' }]);
  };

  const updatePortfolio = (index, field, value) => {
    const newPort = [...portfolio];
    newPort[index] = { ...newPort[index], [field]: value };
    handleChange('portfolio', newPort);
  };

  const removePortfolio = (index) => {
    handleChange('portfolio', portfolio.filter((_, i) => i !== index));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return { bg: '#fef3c7', text: '#d97706', label: '未対応' };
      case 'confirmed': return { bg: '#dbeafe', text: '#2563eb', label: '確定' };
      case 'completed': return { bg: '#dcfce3', text: '#166534', label: '完了' };
      default: return { bg: '#f3f4f6', text: '#374151', label: '不明' };
    }
  };

  const fetchYouTubeTitle = async (index, url) => {
    if (!url || !url.includes('youtube.com/') && !url.includes('youtu.be/')) {
      alert('有効なYouTubeのURLを入力してください。');
      return;
    }
    try {
      const res = await fetch(`https://noembed.com/embed?dataType=json&url=${encodeURIComponent(url)}`);
      const data = await res.json();
      if (data.title) {
        const newPort = [...portfolio];
        newPort[index] = { ...newPort[index], title: data.title, thumbnail_url: data.thumbnail_url };
        handleChange('portfolio', newPort);
      } else {
        alert('タイトルの取得に失敗しました。URLが正しいか確認してください。');
      }
    } catch (e) {
      console.error(e);
      alert('ネットワークエラーが発生しました。');
    }
  };

  const getYoutubeThumbnail = (url, fetchedThumb) => {
    if (fetchedThumb) return fetchedThumb;
    if (!url) return '';
    const match = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?]+)/);
    if (match && match[1]) {
      return `https://img.youtube.com/vi/${match[1]}/mqdefault.jpg`;
    }
    return '';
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
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      <div style={{ backgroundColor: 'var(--surface-color)', borderBottom: '1px solid var(--border-color)', padding: '0.5rem 2rem', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{myProfile.name || 'ゲスト'} さん</span>
        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.2rem 0.8rem', fontSize: '0.8rem' }}>
          <LogOut size={14} style={{ marginRight: '0.25rem', display: 'inline' }} /> ログアウト
        </button>
      </div>

      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: '70px', zIndex: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="tabs-container" style={{ display: 'flex', gap: '2rem', overflowX: 'auto' }}>
            <button onClick={() => setActiveTab('dashboard')} style={getTabStyle(activeTab === 'dashboard')}>
              <Home size={18} /> ホーム
            </button>
            <button onClick={() => setActiveTab('bookings')} style={getTabStyle(activeTab === 'bookings')}>
              <CalendarIcon size={18} /> 依頼管理
            </button>
            <button onClick={() => setActiveTab('pricing')} style={getTabStyle(activeTab === 'pricing')}>
              <List size={18} /> 提供サービス・料金
            </button>
            <button onClick={() => setActiveTab('portfolio')} style={getTabStyle(activeTab === 'portfolio')}>
              <Play size={18} /> 実績（ポートフォリオ）
            </button>
            <button onClick={() => setActiveTab('profile')} style={getTabStyle(activeTab === 'profile')}>
              <User size={18} /> プロフィール
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 0' }}>
            {success && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#166534', backgroundColor: '#dcfce3', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 'bold', animation: 'fadeIn 0.3s' }}>
                <Check size={14} /> 保存完了
              </span>
            )}
            {activeTab !== 'dashboard' && (
              <button onClick={handleSave} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.5rem', fontSize: '0.95rem' }}>
                <Save size={16} /> 保存する
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="admin-main-content" style={{ flex: 1, padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {activeTab === 'dashboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            <div style={{ 
              padding: '3rem', 
              backgroundColor: 'var(--surface-color)', 
              borderRadius: 'var(--radius)',
              border: '3px solid var(--border-color)',
              boxShadow: '6px 6px 0px rgba(194, 65, 12, 0.08)',
              display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap'
            }}>
              <div style={{ 
                width: '100px', height: '100px', borderRadius: '50%', backgroundColor: 'var(--surface-color)',
                border: '4px solid var(--surface-light)', backgroundImage: `url(${myProfile.imageUrl || ''})`, backgroundSize: 'cover', backgroundPosition: 'center',
                display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0
              }}>
                {!myProfile.imageUrl && <ImageIcon size={40} color="var(--text-secondary)" />}
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  ようこそ、{myProfile.name || 'ゲスト'}さん！
                </h2>
                <p style={{ marginTop: '0.75rem', fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  今日も山小屋スタジオのポータルをご利用いただきありがとうございます。<br/>
                  上のタブメニューから、プロフィールや実績などの情報を更新できます。
                </p>
                <div style={{ marginTop: '1rem' }}>
                  <span style={{ fontSize: '0.85rem', backgroundColor: 'var(--surface-light)', padding: '0.4rem 1rem', borderRadius: '999px', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                    {myProfile.roles && myProfile.roles.includes('mix') && myProfile.roles.includes('rec') ? 'REC & MIX兼業エンジニア' : 
                     myProfile.roles && myProfile.roles.includes('mix') ? 'MIX専業エンジニア' : 'REC専業エンジニア'}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              
              {myProfile.roles && myProfile.roles.includes('rec') && (
                <div className="card" style={{ padding: '2rem', border: '3px solid var(--border-color)', boxShadow: '4px 4px 0px rgba(0,0,0,0.03)' }}>
                  <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    <Bell size={20} color="var(--accent-color)" /> 新着のREC依頼
                  </h3>
                  <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                    <span style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-primary)', lineHeight: 1 }}>0</span>
                    <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>件</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>現在、対応待ちのREC依頼はありません。</p>
                </div>
              )}

              {myProfile.roles && myProfile.roles.includes('mix') && (
                <div className="card" style={{ padding: '2rem', border: '3px solid var(--border-color)', boxShadow: '4px 4px 0px rgba(0,0,0,0.03)' }}>
                  <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    <Bell size={20} color="var(--accent-color)" /> 新着のMIX依頼
                  </h3>
                  <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                    <span style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-primary)', lineHeight: 1 }}>0</span>
                    <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>件</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>現在、対応待ちのMIX依頼はありません。</p>
                </div>
              )}

              <div className="card" style={{ padding: '2rem', border: '3px solid var(--border-color)', boxShadow: '4px 4px 0px rgba(0,0,0,0.03)' }}>
                <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                  <ImageIcon size={20} color="#10b981" /> プロフィール充実度
                </h3>
                
                <div style={{ marginTop: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>完成度</span>
                    <span style={{ fontSize: '0.9rem', color: '#10b981', fontWeight: 'bold' }}>100%</span>
                  </div>
                  <div style={{ width: '100%', height: '16px', backgroundColor: 'var(--surface-light)', borderRadius: '999px', overflow: 'hidden', border: '2px solid var(--border-color)' }}>
                    <div style={{ width: '100%', height: '100%', backgroundColor: '#10b981', borderRadius: '999px' }}></div>
                  </div>
                </div>
                
                <p style={{ margin: '1.5rem 0 0 0', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                  プロフィールは完璧です！魅力的なページになっています。
                </p>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <ImageIcon color="var(--accent-color)" /> アイコン・SNS
                </h3>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" style={{ marginBottom: '1rem', display: 'block' }}>アイコン画像（アップロード）</label>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div 
                      style={{ 
                        width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--surface-color)',
                        border: '2px solid var(--border-color)',
                        backgroundImage: `url(${myProfile.imageUrl || ''})`, backgroundSize: 'cover', backgroundPosition: 'center',
                        display: 'flex', justifyContent: 'center', alignItems: 'center'
                      }}
                    >
                      {!myProfile.imageUrl && <ImageIcon color="var(--text-secondary)" />}
                    </div>
                    <div>
                      <input 
                        type="file" 
                        accept="image/png, image/jpeg, image/jpg" 
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                        id="icon-upload"
                      />
                      <label 
                        htmlFor="icon-upload" 
                        className="btn btn-outline" 
                        style={{ cursor: 'pointer', display: 'inline-block', fontSize: '0.9rem' }}
                      >
                        PCから画像を選択
                      </label>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>推奨サイズ: 正方形 (JPG/PNG, 2MB以下)</p>
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label">表示名</label>
                  <input type="text" className="form-control" value={myProfile.name || ''} onChange={e => handleChange('name', e.target.value)} />
                </div>
                
              </div>

              <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <Tag color="var(--accent-color)" /> スキル・条件
                </h3>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" style={{ marginBottom: '0.25rem', display: 'block', fontSize: '1.05rem' }}>ジャンルタグ</label>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.4' }}>得意なジャンルを選択してください。依頼者がクリエイターを探す際の参考になります。（最大5つ）</p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {PRESET_TAGS.map(tag => {
                      const isSelected = (myProfile.tags || []).includes(tag);
                      return (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          style={{
                            padding: '0.4rem 0.8rem',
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
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label">納期の目安</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Clock size={20} color="var(--text-secondary)" />
                    <input type="text" className="form-control" value={myProfile.deliveryTime} onChange={e => handleChange('deliveryTime', e.target.value)} />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <MessageSquare color="var(--accent-color)" /> 自己紹介・メッセージ
              </h3>
              <textarea 
                ref={textareaRef}
                className="form-control" 
                rows={4} 
                value={myProfile.description || ''} 
                onChange={handleDescriptionChange}
                style={{ resize: 'none', overflow: 'hidden', minHeight: '150px' }}
                placeholder="はじめまして！〇〇と申します。..."
              ></textarea>
            </div>
            
          </div>
        )}

        {activeTab === 'pricing' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            
            {myProfile.roles && myProfile.roles.includes('rec') && (
              <div className="card" style={{ padding: '3rem' }}>
                <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  RECエンジニア 設定
                </h2>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--surface-light)', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
                  <p style={{ margin: 0, fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>REC料金：固定（スタジオ規定に基づく）</p>
                  <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    RECエンジニアとしての料金は全エンジニア共通のスタジオ固定料金が適用されるため、個別の価格設定は不要です。
                  </p>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', border: '2px solid var(--border-color)', borderRadius: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    <input 
                      type="checkbox" 
                      checked={myProfile.isAvailableForRec ?? true} 
                      onChange={e => handleChange('isAvailableForRec', e.target.checked)} 
                      style={{ width: '24px', height: '24px', accentColor: 'var(--accent-color)' }} 
                    />
                    現在、新規のREC依頼を受け付ける
                  </label>
                </div>
              </div>
            )}

            {myProfile.roles && myProfile.roles.includes('mix') && (
              <div className="card" style={{ padding: '3rem' }}>
                <h2 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  MIXエンジニア 料金プラン設定
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                  あなたのMix料金プランを設定できます。対応しないプランはオフにしてください。
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {['standard', 'oneChorus', 'shortVideo'].map(planKey => {
                  const plan = pricing[planKey];
                  return (
                    <div key={planKey} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', backgroundColor: 'var(--surface-light)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', minWidth: '180px' }}>
                        <input 
                          type="checkbox" 
                          checked={plan.enabled} 
                          onChange={e => handleChange('pricing', { ...pricing, [planKey]: { ...plan, enabled: e.target.checked } })}
                          style={{ width: '20px', height: '20px', accentColor: 'var(--accent-color)' }}
                        />
                        <span style={{ fontWeight: 'bold' }}>{plan.name}</span>
                      </label>
                      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input 
                          type="number" 
                          className="form-control" 
                          value={plan.price} 
                          onChange={e => handleChange('pricing', { ...pricing, [planKey]: { ...plan, price: parseInt(e.target.value) || 0 } })}
                          disabled={!plan.enabled}
                          style={{ maxWidth: '150px', textAlign: 'right', backgroundColor: plan.enabled ? 'var(--surface-color)' : '#e5e7eb' }}
                        />
                        <span>円（税込）</span>
                      </div>
                    </div>
                  );
                })}

                <h3 style={{ marginTop: '2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  追加オプション
                </h3>

                {pricing.options.map((opt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', backgroundColor: 'var(--surface-light)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', minWidth: '180px' }}>
                      <input 
                        type="checkbox" 
                        checked={opt.enabled} 
                        onChange={e => {
                          const newOpts = [...pricing.options];
                          newOpts[i].enabled = e.target.checked;
                          handleChange('pricing', { ...pricing, options: newOpts });
                        }}
                        style={{ width: '20px', height: '20px', accentColor: 'var(--accent-color)' }}
                      />
                      <span style={{ fontWeight: 'bold' }}>{opt.name}</span>
                    </label>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <input 
                        type="number" 
                        className="form-control" 
                        value={opt.price} 
                        onChange={e => {
                          const newOpts = [...pricing.options];
                          newOpts[i].price = parseInt(e.target.value) || 0;
                          handleChange('pricing', { ...pricing, options: newOpts });
                        }}
                        disabled={!opt.enabled}
                        style={{ maxWidth: '150px', textAlign: 'right', backgroundColor: opt.enabled ? 'var(--surface-color)' : '#e5e7eb' }}
                      />
                      <span>円（税込）</span>
                    </div>
                  </div>
                ))}
              </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="card" style={{ padding: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Play color="var(--accent-color)" /> ポートフォリオ（過去の実績）
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              あなたの関わった作品のYouTubeリンクを登録できます。最大6件まで表示可能です。
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {portfolio.map((item, index) => {
                const thumb = getYoutubeThumbnail(item.url, item.thumbnail_url);
                return (
                  <div key={item.id} style={{ backgroundColor: 'var(--surface-color)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                    
                    {/* Header Row: URL and Actions */}
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                      <div style={{ flex: 1, minWidth: '200px', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--surface-light)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                        <LinkIcon size={18} color="var(--text-secondary)" />
                        <input 
                          type="text" 
                          value={item.url || ''} 
                          onChange={e => updatePortfolio(index, 'url', e.target.value)} 
                          placeholder="YouTube URLを入力..."
                          style={{ border: 'none', background: 'transparent', flex: 1, outline: 'none', fontSize: '0.95rem', color: 'var(--text-primary)' }}
                        />
                      </div>
                      <button onClick={() => fetchYouTubeTitle(index, item.url)} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
                        情報取得
                      </button>
                      <button onClick={() => removePortfolio(index)} className="btn btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444', padding: '0.5rem', backgroundColor: '#fef2f2' }} title="削除">
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Content Row: Thumbnail + Details */}
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                      {/* Thumbnail Preview */}
                      <div style={{ width: '220px', flexShrink: 0 }}>
                        {thumb ? (
                          <div style={{ width: '100%', aspectRatio: '16/9', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#000', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                            <img src={thumb} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                        ) : (
                          <div style={{ width: '100%', aspectRatio: '16/9', borderRadius: '8px', backgroundColor: 'var(--surface-light)', border: '1px dashed var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            No Image
                          </div>
                        )}
                      </div>

                      {/* Title and Notes */}
                      <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ flex: 1 }}>
                            <label className="form-label" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>作品タイトル</label>
                            <input 
                              type="text" 
                              className="form-control" 
                              value={item.title || ''} 
                              onChange={e => updatePortfolio(index, 'title', e.target.value)} 
                              placeholder="例：〇〇様 歌ってみた Mix担当" 
                              style={{ fontSize: '1rem', fontWeight: 'bold' }} 
                            />
                          </div>
                          <div style={{ width: '150px' }}>
                            <label className="form-label" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>担当ポジション</label>
                            <select 
                              className="form-control" 
                              value={item.role || 'MIXのみ'} 
                              onChange={e => updatePortfolio(index, 'role', e.target.value)}
                              style={{ padding: '0.75rem 0.5rem', fontSize: '0.9rem' }}
                            >
                              <option value="MIXのみ">MIXのみ</option>
                              <option value="RECのみ">RECのみ</option>
                              <option value="REC & MIX">REC & MIX</option>
                              <option value="その他">その他</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <MessageSquare size={14} /> 備考・アピールポイント
                          </label>
                          <textarea 
                            className="form-control" 
                            value={item.notes || ''} 
                            onChange={e => {
                              updatePortfolio(index, 'notes', e.target.value);
                              e.target.style.height = 'auto';
                              e.target.style.height = e.target.scrollHeight + 'px';
                            }}
                            style={{ resize: 'none', overflow: 'hidden', minHeight: '70px', fontSize: '0.95rem' }}
                            placeholder="例：ボーカルの抜け感を意識してMIXしました。"
                          ></textarea>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={addPortfolio} className="btn btn-outline" style={{ marginTop: '2rem', width: '100%', borderStyle: 'dashed', padding: '1rem' }}>
              <Plus size={20} /> 実績を追加する
            </button>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="card animate-fade-in" style={{ padding: '2rem' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
              <CalendarIcon color="var(--accent-color)" /> 依頼管理
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              現在受け付けている依頼の一覧です。進行状況に合わせてステータスを更新してください。
            </p>
            
            <div className="admin-table-wrapper" style={{ padding: 0, overflowX: 'auto', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <table className="pricing-table admin-responsive-table" style={{ margin: 0, border: 'none', boxShadow: 'none', width: '100%' }}>
                <thead>
                  <tr>
                    <th>日時</th>
                    <th>お名前</th>
                    <th>プラン / 内容</th>
                    <th>ステータス</th>
                    <th>ステータス変更</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(booking => {
                    const statusInfo = getStatusColor(booking.status);
                    return (
                      <tr key={booking.id}>
                        <td data-label="日時">
                          <div style={{ fontWeight: 'bold' }}>{booking.date}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{booking.time}</div>
                        </td>
                        <td data-label="お名前">
                          <button 
                            onClick={() => setSelectedBooking(booking)}
                            style={{ background: 'none', border: 'none', padding: 0, color: 'var(--accent-color)', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', textDecoration: 'underline' }}
                          >
                            {booking.name} 様
                          </button>
                        </td>
                        <td data-label="プラン / 内容">
                          <div style={{ textAlign: 'right' }}>{booking.plan}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'right' }}>{booking.type}</div>
                        </td>
                        <td data-label="ステータス">
                          <span style={{ backgroundColor: statusInfo.bg, color: statusInfo.text, padding: '0.35rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 'bold', display: 'inline-block' }}>
                            {statusInfo.label}
                          </span>
                        </td>
                        <td data-label="ステータス変更">
                          <select 
                            value={booking.status} 
                            onChange={(e) => {
                              setBookings(bookings.map(b => b.id === booking.id ? { ...b, status: e.target.value } : b));
                              setSuccess(true);
                              setTimeout(() => setSuccess(false), 3000);
                            }}
                            style={{ padding: '0.5rem', borderRadius: '4px', border: '2px solid var(--border-color)', fontWeight: 'bold', cursor: 'pointer', width: '100%', maxWidth: '140px' }}
                          >
                            <option value="pending">未対応</option>
                            <option value="confirmed">確定</option>
                            <option value="completed">完了</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            {bookings.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                現在依頼はありません
              </div>
            )}
          </div>
        )}

        </div>
      </div>
      
      {/* Booking Details Modal */}
      {selectedBooking && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem', position: 'relative' }}>
            <button 
              onClick={() => setSelectedBooking(null)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}
            >
              <X size={24} color="var(--text-secondary)" />
            </button>
            
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', marginTop: 0 }}>
              <User color="var(--accent-color)" /> 案件詳細
            </h2>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>お名前</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedBooking.name} 様</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={14} /> 予約日</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedBooking.date}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> 時間帯</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedBooking.time}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', backgroundColor: 'var(--surface-light)', padding: '1rem', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>依頼内容 / プラン</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{selectedBooking.type} - {selectedBooking.plan}</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Mail size={14} /> メールアドレス</span>
                  <span>{selectedBooking.email || '未設定'}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Phone size={14} /> 電話番号</span>
                  <span>{selectedBooking.phone || '未設定'}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><FileText size={14} /> メッセージ / 備考</span>
                <div style={{ backgroundColor: 'var(--surface-color)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', minHeight: '100px', whiteSpace: 'pre-wrap' }}>
                  {selectedBooking.message || '備考はありません。'}
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
              <button onClick={() => setSelectedBooking(null)} className="btn btn-outline" style={{ padding: '0.75rem 2.5rem' }}>
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerDashboard;
