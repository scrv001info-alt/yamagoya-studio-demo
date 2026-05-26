import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Music, Mic, SlidersHorizontal, CalendarCheck } from 'lucide-react';

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        height: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'url("/images/real_studio.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to bottom, rgba(26, 22, 20, 0.3), rgba(26, 22, 20, 0.95))',
          boxShadow: 'inset 0 0 150px rgba(0,0,0,0.8)'
        }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>
            最高の音を、<br/><span style={{ color: 'var(--accent-color)' }}>温もり</span>のある空間で。
          </h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', color: '#e7e5e4' }}>
            歌い手、VTuber、バンドからナレーションまで。<br/>
            プロ品質の機材とアットホームな環境を備えたレコーディングスタジオ。
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <Link to="/booking" className="btn btn-primary">
              <CalendarCheck size={20} />
              予約・お問い合わせ
            </Link>
            <Link to="/studio" className="btn btn-outline">
              スタジオ詳細を見る
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ backgroundColor: 'var(--surface-color)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>山小屋スタジオの特徴</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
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
          </div>
        </div>
      </section>

      {/* Flow Section */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>ご利用の流れ</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', alignItems: 'flex-start' }}>
              <div style={{ backgroundColor: 'var(--accent-color)', color: '#fff', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>1</div>
              <div>
                <h3>ご予約・お問い合わせ</h3>
                <p style={{ color: 'var(--text-secondary)' }}>予約フォームのカレンダーより希望日時を選択し、必要事項を記入して送信してください。内容を確認後、スタッフより折り返しご連絡いたします。</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', alignItems: 'flex-start' }}>
              <div style={{ backgroundColor: 'var(--surface-light)', color: 'var(--text-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>2</div>
              <div>
                <h3>事前の打ち合わせ</h3>
                <p style={{ color: 'var(--text-secondary)' }}>録音内容、使用機材、当日のスケジュールについて事前にすり合わせを行います。初めての方もエンジニアがしっかりサポートします。</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', alignItems: 'flex-start' }}>
              <div style={{ backgroundColor: 'var(--surface-light)', color: 'var(--text-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>3</div>
              <div>
                <h3>レコーディング当日</h3>
                <p style={{ color: 'var(--text-secondary)' }}>機材のセッティングからスタート。アットホームな環境でリラックスして最高のパフォーマンスを発揮してください。</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
              <div style={{ backgroundColor: 'var(--surface-light)', color: 'var(--text-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>4</div>
              <div>
                <h3>データのお渡し・ご精算</h3>
                <p style={{ color: 'var(--text-secondary)' }}>録音したデータの書き出しを行い、その場でお渡しします。料金は当日現金でのお支払いとなります。</p>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Link to="/pricing" className="btn btn-outline" style={{ marginRight: '1rem' }}>料金表を見る</Link>
            <Link to="/booking" className="btn btn-primary">空き状況を確認する <ArrowRight size={20}/></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
