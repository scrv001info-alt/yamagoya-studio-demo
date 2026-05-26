import React from 'react';
import { Headphones, Coffee, Settings } from 'lucide-react';

const Studio = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>スタジオについて</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem', fontSize: '1.2rem' }}>
          プロフェッショナルなクオリティと、アットホームな居心地の良さを両立。
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center', marginBottom: '5rem' }}>
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>最高のパフォーマンスを引き出す空間</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
              山小屋スタジオは、歌い手、VTuber、バンドマンなど、すべてのクリエイターがリラックスして最高のパフォーマンスを発揮できるように設計されたレコーディングスタジオです。
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              木材をふんだんに使用した内装は、視覚的な温かみだけでなく、優れた音響特性も備えています。長時間のレコーディングでも耳や体が疲れにくい、自然で心地よい響きを実現しました。
            </p>
          </div>
          <div style={{ backgroundColor: 'var(--surface-color)', height: '400px', borderRadius: '8px', backgroundImage: 'url("/images/real_studio.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}></div>
        </div>

        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>主なサービス内容</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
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
        </div>
      </div>
    </div>
  );
};

export default Studio;
