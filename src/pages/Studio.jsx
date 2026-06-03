import React from 'react';
import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel';
import { Headphones, Coffee, Settings, Link as LinkIcon } from 'lucide-react';
import CTA from '../components/CTA';

const Studio = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>スタジオについて</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem', fontSize: '1.2rem' }}>
          プロフェッショナルなクオリティと、アットホームな居心地の良さを両立。
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'center', marginBottom: '5rem' }}>
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>最高のパフォーマンスを引き出す空間</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
              山小屋スタジオは、歌い手、VTuber、バンドマンなど、すべてのクリエイターがリラックスして最高のパフォーマンスを発揮できるように設計されたレコーディングスタジオです。
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              木材をふんだんに使用した内装は、視覚的な温かみだけでなく、優れた音響特性も備えています。長時間のレコーディングでも耳や体が疲れにくい、自然で心地よい響きを実現しました。
            </p>
          </div>
          <div style={{ position: 'relative', backgroundColor: 'var(--surface-color)', height: '400px', borderRadius: 'var(--radius)', border: '3px solid var(--border-color)', boxShadow: '6px 6px 0px rgba(69, 26, 3, 0.15)', overflow: 'hidden' }}>
            {/* DSLR-like Image */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("/images/real_studio.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'saturate(1.4) contrast(1.2) brightness(1.05) drop-shadow(0 0 10px rgba(0,0,0,0.1))' }}></div>
            {/* Warm overlay */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(135deg, rgba(254, 243, 199, 0.2), rgba(234, 179, 8, 0.1))' }}></div>
            {/* Vignette effect (DSLR lens corner darkening) */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.5) 120%)' }}></div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'center', marginBottom: '6rem' }}>
          <div style={{ position: 'relative', backgroundColor: 'var(--surface-color)', height: '400px', borderRadius: 'var(--radius)', border: '3px solid var(--border-color)', boxShadow: '6px 6px 0px rgba(69, 26, 3, 0.15)', overflow: 'hidden' }}>
            {/* DSLR-like Image */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("/images/booth.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'saturate(1.3) contrast(1.15) brightness(1.05) drop-shadow(0 0 10px rgba(0,0,0,0.1))' }}></div>
            {/* Vignette effect (DSLR lens corner darkening) */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.5) 120%)' }}></div>
          </div>
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>集中力を高める専用防音ブース</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
              クリアで高品質な音を収録するために欠かせないのが、外部の雑音をシャットアウトし、適切な吸音・反射をコントロールされた防音環境です。
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              山小屋スタジオのレコーディングブースは、アーティストが周囲を気にせず自分の声や演奏だけに没入できる完全なプライベート空間。長時間のテイクでも圧迫感を感じさせない、適度な広さと居心地の良さを確保しています。
            </p>
          </div>
        </div>

        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>主なサービス内容</h2>
        <Carousel>
          <div className="card">
            <Headphones size={40} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
            <h3>ボーカル・ナレーション収録</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              ハイエンドマイクとアウトボードを使用し、抜けの良さと太さを兼ね備えた音で収録します。ピッチ補正などのエディット作業も承ります。
            </p>
          </div>
          <div className="card">
            <Settings size={40} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
            <h3>バンド・楽器レコーディング</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              ギター、ベース、アコースティック楽器など、楽器の特性に合わせた最適なマイキングで、生々しいサウンドを捉えます。
            </p>
          </div>
          <div className="card">
            <Coffee size={40} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
            <h3>ミックス・マスタリング</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              収録した音源を、市販CDレベルのクオリティに仕上げます。立ち会いでのミックスダウンも可能です（要予約）。
            </p>
          </div>
        </Carousel>

        {/* Facility & Amenities Section */}
        <h2 style={{ textAlign: 'center', margin: '6rem 0 3rem' }}>設備・周辺環境</h2>
        <Carousel>
          <div className="card" style={{ padding: '2.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🏠</span> 広さ・収容人数
            </h3>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.75rem' }}><strong>コントロールルーム：</strong><br/>ゆったりと約5名様までお入りいただけます。バンドのメンバー全員での確認作業や休憩も快適です。</li>
              <li><strong>防音ブース：</strong><br/>1名様用の完全なプライベート空間です。ボーカルやナレーション収録などに集中して取り組めます。</li>
            </ul>
          </div>
          
          <div className="card" style={{ padding: '2.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🚗</span> 駐車場・周辺環境
            </h3>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.75rem' }}><strong>専用駐車場：</strong><br/>普通車1台まで無料で駐車いただけます。（※ご利用を希望される場合は、ご予約時に事前にお申し出ください）</li>
              <li><strong>周辺施設：</strong><br/>スタジオから徒歩5分の場所にコンビニがございます。長丁場のレコーディング中の息抜きやお買い物にも便利です。</li>
            </ul>
          </div>
        </Carousel>

        {/* Profile Section */}
        <h2 style={{ textAlign: 'center', margin: '6rem 0 3rem' }}>小屋長プロフィール</h2>
        <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 300px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <img 
              src="/images/profile.jpg" 
              alt="しんしゃん" 
              style={{ 
                width: '240px', 
                height: '240px', 
                objectFit: 'cover', 
                objectPosition: '85% 20%', /* Automatically crops out the left text and focuses on the character */
                borderRadius: '50%', 
                border: '5px solid var(--accent-color)', 
                boxShadow: '6px 6px 0px rgba(69, 26, 3, 0.15)',
                backgroundColor: '#fff'
              }} 
            />
            <h3 style={{ marginTop: '2rem', marginBottom: '0.5rem', fontSize: '1.8rem' }}>しんしゃん</h3>
            <p style={{ color: 'var(--text-secondary)', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Δ 山小屋スタジオ 小屋長</p>
            <p style={{ fontWeight: 'bold', color: 'var(--accent-alt)', padding: '0.5rem 1rem', border: '2px solid var(--accent-alt)', borderRadius: '20px', display: 'inline-block', marginBottom: '1.5rem' }}>
              エンジニア / マルチプレイヤー
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://x.com/shinshan810" target="_blank" rel="noopener noreferrer" className="social-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1DA1F2', fontWeight: 'bold', padding: '0.5rem 1rem', backgroundColor: 'var(--surface-light)', borderRadius: '8px', border: '2px solid var(--border-color)', boxShadow: '2px 2px 0px rgba(69, 26, 3, 0.15)' }}>
                <LinkIcon size={18} /> X (Twitter)
              </a>
              <a href="https://www.nicovideo.jp/user/3903842?rf=nvpc&rp=watch&ra=video_information" target="_blank" rel="noopener noreferrer" className="social-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#252525', fontWeight: 'bold', padding: '0.5rem 1rem', backgroundColor: 'var(--surface-light)', borderRadius: '8px', border: '2px solid var(--border-color)', boxShadow: '2px 2px 0px rgba(69, 26, 3, 0.15)' }}>
                <LinkIcon size={18} /> ニコニコ動画
              </a>
            </div>
          </div>
          <div style={{ flex: '2 1 400px' }}>
            <p style={{ marginBottom: '2rem', lineHeight: '1.8', fontSize: '1.1rem' }}>
              山小屋スタジオのオーナー兼メインエンジニア。歌唱から4〜12弦楽器の演奏、そしてRec&Mixまでをこなすマルチプレイヤーです。他エンジニア様の立ち合いも大歓迎です！
            </p>
            
            <h4 style={{ color: 'var(--accent-color)', borderBottom: '2px dashed var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem', fontSize: '1.3rem' }}>音楽活動・エンジニアリング</h4>
            <ul style={{ listStyleType: 'none', paddingLeft: 0, marginBottom: '2.5rem', color: 'var(--text-secondary)' }}>
              <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent-color)' }}>▶</span>
                <div><strong>ボーカル：</strong>情感豊かな歌唱を得意とし、自らもレコーディングに参加。</div>
              </li>
              <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent-color)' }}>▶</span>
                <div><strong>楽器：</strong>ギター（エレキ・アコギ）、ベースをはじめ、12弦ギターなど多弦楽器も演奏。</div>
              </li>
              <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent-color)' }}>▶</span>
                <div><strong>エンジニア：</strong>Rec&Mixを本業とし、Pro Tools HDX環境を完備。バンド録音、ボーカル録音、歌ってみた、リアンプなど幅広く対応。</div>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent-color)' }}>▶</span>
                <div><strong>音楽の好み：</strong>古き良きロック、プログレッシブ・ロックを中心に、幅広いジャンルを愛す。</div>
              </li>
            </ul>

            <h4 style={{ color: 'var(--accent-color)', borderBottom: '2px dashed var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem', fontSize: '1.3rem' }}>人物像・趣味</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
              <div style={{ backgroundColor: 'var(--surface-light)', padding: '1rem', borderRadius: '8px' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>好きな国</strong>
                アイルランド
              </div>
              <div style={{ backgroundColor: 'var(--surface-light)', padding: '1rem', borderRadius: '8px' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>好きな動物</strong>
                マンタ、ゾウガメ、ドードー
              </div>
              <div style={{ backgroundColor: 'var(--surface-light)', padding: '1rem', borderRadius: '8px' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>好きなもの</strong>
                ミスド、マクロス、アニメ
              </div>
              <div style={{ backgroundColor: 'var(--surface-light)', padding: '1rem', borderRadius: '8px' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>生まれ変わったら</strong>
                深海魚になりたい
              </div>
            </div>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '2px solid var(--surface-light)', backgroundColor: '#fff' }}>
              日常では「おはよう投稿」や食べ物ネタ、音楽・アニメの話題をゆるく発信する、親しみやすいキャラクターです。スタジオでもどうぞリラックスしてレコーディングをお楽しみください！
            </p>
          </div>
        </div>

        {/* Link to Engineers Page */}
        <div style={{ textAlign: 'center', padding: '4rem 2rem', marginTop: '2rem', marginBottom: '4rem', backgroundColor: 'var(--surface-light)', borderRadius: 'var(--radius)', border: '2px dashed var(--accent-color)' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>多彩な提携エンジニアのご紹介</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
            山小屋スタジオでは、小屋長以外にもさまざまな得意分野を持つ<br />
            プロフェッショナルなエンジニアと多数提携しております。<br />
            お客様のジャンルやご要望に合わせて、最適なエンジニアをご指名いただけます。
          </p>
          <Link to="/engineers" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            提携エンジニア一覧を見る
          </Link>
        </div>

      </div>
      <CTA />
    </div>
  );
};

export default Studio;
