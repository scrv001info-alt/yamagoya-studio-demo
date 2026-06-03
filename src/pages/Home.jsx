import React from 'react';
import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel';
import { ArrowRight, Music, Mic, SlidersHorizontal, CalendarCheck, PlayCircle, Star, MessageCircleQuestion, ChevronDown, Sparkles } from 'lucide-react';
import CTA from '../components/CTA';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { defaultPortfolioData } from '../data/defaultData';

const Home = () => {
  const [portfolioData] = useLocalStorage('studio_portfolio', defaultPortfolioData);
  const [playingVideoId, setPlayingVideoId] = React.useState(null);

  const getVideoId = (url) => {
    if (!url) return null;
    const match = url.match(/embed\/([^?]+)/);
    return match ? match[1] : null;
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        height: 'calc(100vh - 74px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        width: '100%'
      }}>
        <div style={{
          position: 'absolute',
          top: '-10px', left: '-10px', right: '-10px', bottom: '-10px',
          backgroundImage: 'url("/images/real_studio.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          filter: 'brightness(0.8) contrast(1.1)'
        }}></div>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to bottom, rgba(28, 25, 23, 0.7), rgba(28, 25, 23, 0.9))',
        }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 className="hero-title" style={{ marginBottom: '1.5rem', color: '#fff', textShadow: '0 4px 12px rgba(0,0,0,0.5)', letterSpacing: '0.05em' }}>
            最高の一発を、ここで。
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', color: 'rgba(255, 255, 255, 0.9)', fontWeight: '500', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            プロフェッショナル機材と、アナログな温もりが共存する空間。
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/booking" className="btn btn-primary" style={{ width: '100%', maxWidth: '300px' }}>
              <CalendarCheck size={20} />
              予約・お問い合わせ
            </Link>
            <Link to="/studio" className="btn btn-outline-light" style={{ width: '100%', maxWidth: '300px' }}>
              スタジオ詳細を見る
            </Link>
          </div>
        </div>
      </section>

      {/* Plan Entry Points */}
      <section className="section" style={{ padding: '4rem 0 1rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {/* Normal Plan */}
            <Link to="/pricing" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '2px solid transparent', transition: 'all 0.3s' }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--accent-color)'} onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'}>
              <div style={{ background: 'var(--surface-color)', padding: '1.25rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
                <Mic size={40} color="var(--text-secondary)" />
              </div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>通常プラン</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 'bold' }}>バンド・ナレーション・本格REC</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>プロフェッショナルな機材と環境で、<br/>妥協のない音作りを。</p>
            </Link>

            {/* Light Plan */}
            <Link to="/light-plan" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '2px solid var(--accent-color)', background: 'linear-gradient(to bottom right, #fff, #fff9f5)', transition: 'all 0.3s', position: 'relative', overflow: 'hidden' }} onMouseOver={e => {e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(217, 119, 87, 0.15)'}} onMouseOut={e => {e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow)'}}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'var(--accent-color)', color: '#fff', fontSize: '0.9rem', fontWeight: 'bold', padding: '0.35rem' }}>3時間 11,000円（税込）</div>
              <div style={{ background: 'rgba(217, 119, 87, 0.1)', padding: '1.25rem', borderRadius: '50%', marginBottom: '1.5rem', marginTop: '1.5rem' }}>
                <Sparkles size={40} color="var(--accent-color)" />
              </div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>ライトプラン</h2>
              <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontWeight: 'bold' }}>歌い手・VTuber応援</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>初めての「歌ってみた」から<br/>MIX一貫制作まで高コスパで。</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ backgroundColor: 'var(--surface-color)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>山小屋スタジオの特徴</h2>
          <Carousel>
            <div className="card" style={{ textAlign: 'center' }}>
              <Mic size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
              <h3>厳選されたプロフェッショナル機材</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>Neumann U87Aiをはじめとするハイエンドマイク群と、SSLやNeveクローンなどのアウトボードを備え、妥協のない音作りをサポートします。</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <Music size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
              <h3>多様なレコーディングに対応</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>ボーカル録音、バンド一発録り、ボイスドラマ収録など、用途に合わせた柔軟なマイキングとセッティングが可能です。</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <SlidersHorizontal size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
              <h3>リラックスできる空間</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>長時間のレコーディングでも疲れにくい、山小屋をイメージした温かみのあるインテリア。集中して制作に打ち込めます。</p>
            </div>
          </Carousel>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <PlayCircle color="var(--accent-color)" size={32} />
            サウンドサンプル・実績
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>山小屋スタジオでレコーディング・ミックスを行った音源の一部をご紹介します。</p>
          <Carousel>
            {portfolioData.map(item => {
              const videoId = getVideoId(item.embedCode);
              return (
                <div key={item.id} className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ backgroundColor: '#171717', height: '220px', position: 'relative', overflow: 'hidden' }}>
                    {playingVideoId === item.id ? (
                      <iframe 
                        width="100%" 
                        height="100%" 
                        src={`${item.embedCode}?autoplay=1`} 
                        title={item.title} 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      ></iframe>
                    ) : videoId ? (
                      <div 
                        className="video-thumbnail-wrapper"
                        style={{ backgroundImage: `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)` }}
                        onClick={() => setPlayingVideoId(item.id)}
                      >
                        <div className="video-overlay"></div>
                        <PlayCircle size={64} color="var(--accent-color)" className="video-play-icon" />
                      </div>
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                        [YouTube URLが未設定です]
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '1.5rem', flexGrow: 1, backgroundColor: 'var(--surface-color)' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', lineHeight: '1.4' }}>{item.title}</h3>
                    <p style={{ color: 'var(--accent-alt)', fontSize: '0.9rem', fontWeight: 'bold' }}>
                      {Array.isArray(item.roles) ? item.roles.join(' / ') : item.roles}
                    </p>
                  </div>
                </div>
              );
            })}
          </Carousel>
        </div>
      </section>

      {/* Flow Link Section */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <CalendarCheck color="var(--accent-color)" size={32} />
            ご利用の流れ
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            ご予約からレコーディング当日、データのお渡しまでのステップをご案内します。
          </p>
          <Link to="/flow" className="btn btn-outline" style={{ display: 'inline-block' }}>
            ご利用の流れを見る
          </Link>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section" style={{ backgroundColor: 'var(--surface-color)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Star color="var(--accent-color)" size={32} />
            お客様の声
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>実際にご利用いただいたアーティストの皆様からの感想です。</p>
          <Carousel>
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', color: '#f59e0b', marginBottom: '1rem' }}><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /></div>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.6' }}>「初めてのスタジオレコーディングで緊張していましたが、小屋長がとても優しくディレクションしてくれて、リラックスして歌えました。完成した音源のクオリティにも大満足です！」</p>
              <p style={{ fontWeight: 'bold', textAlign: 'right' }}>- 女性ボーカリスト（歌ってみた収録）</p>
            </div>
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', color: '#f59e0b', marginBottom: '1rem' }}><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /></div>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.6' }}>「防音ブースの居心地が良く、何時間でも歌っていられそうでした。こちらの細かなピッチ補正の要望にも嫌な顔ひとつせず付き合っていただき、感謝しかありません。」</p>
              <p style={{ fontWeight: 'bold', textAlign: 'right' }}>- 男性シンガーソングライター</p>
            </div>
          </Carousel>
        </div>
      </section>

      {/* FAQ Link Section */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <MessageCircleQuestion color="var(--accent-color)" size={32} />
            よくある質問
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            駐車場や機材の持ち込みなど、よくお寄せいただくご質問にお答えしています。
          </p>
          <Link to="/faq" className="btn btn-outline" style={{ display: 'inline-block' }}>
            よくある質問を見る
          </Link>
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default Home;
