import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { defaultEngineersData } from '../data/defaultData';
import { ArrowLeft, ExternalLink, MessageSquare, Music, Star, Clock, User, Quote, Check, ChevronRight } from 'lucide-react';

const EngineerProfile = () => {
  const { id } = useParams();
  const [engineers] = useLocalStorage('studio_engineers_v6', defaultEngineersData);
  const [engineer, setEngineer] = useState(null);

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);
    const found = engineers.find(e => e.id === parseInt(id));
    // eslint-disable-next-line
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEngineer(found);
  }, [id, engineers]);

  if (!engineer) {
    return (
      <div className="section" style={{ textAlign: 'center', padding: '10rem 1rem' }}>
        <h2>エンジニアが見つかりませんでした</h2>
        <Link to="/engineers" className="btn btn-outline" style={{ marginTop: '2rem', display: 'inline-block' }}>一覧に戻る</Link>
      </div>
    );
  }

  // We use the actual engineer's portfolio if available.
  // Fallback to defaultEngineersData if local storage is missing the portfolio field entirely (legacy cache)
  const defaultEngineer = defaultEngineersData.find(e => e.id === engineer.id);
  const portfolioItems = engineer.portfolio || defaultEngineer?.portfolio || [];

  // Helper function to convert standard YouTube URLs to embed URLs
  const getEmbedUrl = (url) => {
    if (!url) return '';
    const match = url.match(/[?&]v=([^&]+)/);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    // Also handle youtu.be links
    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    if (shortMatch && shortMatch[1]) {
      return `https://www.youtube.com/embed/${shortMatch[1]}`;
    }
    return url;
  };

  return (
    <div className="animate-fade-in section" style={{ backgroundColor: 'var(--bg-color)', padding: '3rem 0' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/engineers" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem', fontSize: '0.95rem', borderRadius: '999px', border: '1px solid var(--border-color)', backgroundColor: 'var(--surface-color)' }}>
            <ArrowLeft size={16} />
            エンジニア一覧へ戻る
          </Link>
        </div>

        {/* Hero Section (Centered) */}
        <div className="card" style={{ padding: '0', overflow: 'hidden', marginBottom: '3rem', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '16px' }}>
          {/* Cover */}
          <div style={{ height: '180px', background: 'linear-gradient(135deg, var(--accent-color), var(--accent-alt))', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at center, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
          </div>
          
          {/* Avatar */}
          <div style={{ 
            width: '160px', height: '160px', borderRadius: '50%', backgroundColor: 'var(--surface-color)', 
            backgroundImage: engineer.imageUrl ? `url(${engineer.imageUrl})` : 'none',
            backgroundSize: 'cover', backgroundPosition: 'center',
            border: '6px solid var(--surface-color)', boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
            margin: '-80px auto 1rem', position: 'relative', zIndex: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {!engineer.imageUrl && <User size={72} color="var(--border-color)" />}
          </div>

          <div style={{ padding: '0 2rem 3rem', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.25rem', marginBottom: '1rem', color: 'var(--text-primary)', letterSpacing: '0.02em' }}>{engineer.name}</h1>
            
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
              {engineer.roles.includes('rec') && (
                <span style={{ backgroundColor: '#fef3c7', color: '#d97706', padding: '0.4rem 1.25rem', borderRadius: '999px', fontSize: '0.9rem', fontWeight: 'bold' }}>レコーディング対応</span>
              )}
              {engineer.roles.includes('mix') && (
                <span style={{ backgroundColor: '#e0e7ff', color: '#4f46e5', padding: '0.4rem 1.25rem', borderRadius: '999px', fontSize: '0.9rem', fontWeight: 'bold' }}>Mix対応</span>
              )}
            </div>


          </div>
        </div>

        {/* Quick Info Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
              <Clock size={20} color="var(--accent-color)" /> <span style={{ fontSize: '1.05rem', fontWeight: 'bold' }}>納期の目安</span>
            </div>
            <p style={{ fontWeight: 'bold', fontSize: '1.3rem', margin: 0, color: 'var(--text-primary)' }}>{engineer.deliveryTime || '要相談'}</p>
          </div>

          {engineer.tags && engineer.tags.length > 0 && (
            <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: '1.05rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '1rem' }}>得意分野・特徴</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
                {engineer.tags.map((tag, i) => (
                  <span key={i} style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', padding: '0.35rem 0.75rem', borderRadius: '6px', border: '1px solid var(--border-color)', fontSize: '0.85rem', fontWeight: '500' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          
          {/* Description */}
          <section>
            <h2 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '2.5rem', fontSize: '1.75rem', color: 'var(--text-primary)' }}>
              <MessageSquare color="var(--accent-color)" size={28} /> プロフィール
            </h2>
            <div className="card" style={{ padding: '3.5rem', border: '1px solid rgba(0,0,0,0.05)', position: 'relative' }}>
              <Quote size={64} color="var(--surface-light)" style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', zIndex: 0, opacity: 0.5 }} />
              <div style={{ position: 'relative', zIndex: 1, whiteSpace: 'pre-wrap', lineHeight: 2, fontSize: '1.1rem', color: 'var(--text-secondary)', padding: '1rem 0' }}>
                {engineer.description || 'プロフィール文章がまだ設定されていません。'}
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section>
            <h2 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '2.5rem', fontSize: '1.75rem', color: 'var(--text-primary)' }}>
              <Star color="var(--accent-alt)" size={28} /> 料金プラン
            </h2>
            
            {engineer.pricing && engineer.roles.includes('mix') ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {engineer.pricing.standard?.enabled && (
                  <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 2.5rem', borderLeft: '6px solid var(--accent-color)', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>スタンダードプラン</div>
                      <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>フルコーラスのMix・マスタリング</div>
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
                      {engineer.pricing.standard.price.toLocaleString()}円
                    </div>
                  </div>
                )}
                {engineer.pricing.oneChorus?.enabled && (
                  <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 2.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>ワンコーラス</div>
                      <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>1番のみのショートバージョン</div>
                    </div>
                    <div style={{ fontSize: '1.35rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                      {engineer.pricing.oneChorus.price.toLocaleString()}円
                    </div>
                  </div>
                )}
                {engineer.pricing.shortVideo?.enabled && (
                  <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 2.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>ショート動画用</div>
                      <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>TikTokやYouTube Shorts等</div>
                    </div>
                    <div style={{ fontSize: '1.35rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                      {engineer.pricing.shortVideo.price.toLocaleString()}円
                    </div>
                  </div>
                )}
                
                {engineer.pricing.options?.filter(o => o.enabled).length > 0 && (
                  <div className="card" style={{ marginTop: '1rem', padding: '2.5rem' }}>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--text-primary)', borderBottom: '2px dashed var(--border-color)', paddingBottom: '0.75rem' }}>オプション</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {engineer.pricing.options.filter(o => o.enabled).map((opt, i) => (
                        <li key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1rem', color: 'var(--text-primary)' }}>
                            <Check size={20} color="var(--accent-alt)" /> {opt.name}
                          </span>
                          <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--text-primary)' }}>{opt.price.toLocaleString()}円</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center', backgroundColor: 'var(--surface-light)', border: '1px dashed var(--border-color)' }}>
                <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)', lineHeight: 1.8 }}>
                  スタジオ規定のREC料金が適用されます<br/>
                  <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>（追加の指名料等は一切かかりません）</span>
                </p>
              </div>
            )}
          </section>

          {/* Portfolio */}
          {portfolioItems.length > 0 && (
            <section>
              <h2 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '2.5rem', fontSize: '1.75rem', color: 'var(--text-primary)' }}>
                <Music color="var(--accent-color)" size={28} /> 過去の制作実績
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                {portfolioItems.map((item, i) => (
                  <div key={item.id || i} className="card" style={{ padding: '0', display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)' }}>
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', backgroundColor: '#000' }}>
                      <iframe 
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                        src={getEmbedUrl(item.url)} 
                        title={item.title} 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      ></iframe>
                    </div>
                    <div style={{ padding: '2rem' }}>
                      <h4 style={{ margin: '0 0 1rem', fontSize: '1.15rem', lineHeight: '1.5', color: 'var(--text-primary)' }}>{item.title}</h4>
                      {item.notes && (
                        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.7 }}>
                          {item.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <section>
            <div className="card" style={{ padding: '5rem 3rem', textAlign: 'center', background: 'linear-gradient(135deg, var(--surface-color), var(--surface-light))', border: '2px solid var(--accent-color)', borderRadius: '16px', boxShadow: '0 12px 32px rgba(194, 65, 12, 0.08)' }}>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>{engineer.name} さんをご指名いただけます</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.8 }}>
                ご予約フォーム内の「Mix / マスタリングの追加オプション」等で選択してください。
              </p>
              <Link to="/booking" className="btn btn-primary" style={{ padding: '1.25rem 4rem', fontSize: '1.2rem', borderRadius: '999px', boxShadow: '0 8px 24px rgba(194, 65, 12, 0.25)', gap: '0.75rem' }}>
                予約フォームへ進む <ChevronRight size={20} />
              </Link>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default EngineerProfile;
