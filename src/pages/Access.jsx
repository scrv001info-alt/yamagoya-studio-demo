import React from 'react';
import CTA from '../components/CTA';

const Access = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>アクセス</h1>
        
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
            相鉄線 瀬谷駅 または 三ツ境駅からバスで約10〜15分
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.8' }}>
            ※詳細な住所はご予約時にお伝えしております。<br />
            ※ご希望があれば、最寄り駅からの車での送迎も可能です。お気軽にご相談ください！
          </p>
        </div>
        
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          {/* 下瀬谷周辺のGoogle Map（住所を隠しつつエリアだけ伝えるため） */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13000.3248881267!2d139.475459!3d35.467475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601859c6b63d6b05%3A0x6b631e8bb724f5a3!2z56We5aWI5bed55yM5qiq5rWc5biC54Cs6LC35Yy65LiL54Cs6LC3!5e0!3m2!1sja!2sjp!4v1700000000000!5m2!1sja!2sjp" 
            width="100%" 
            height="400" 
            style={{ border: 0, borderRadius: 'var(--radius)' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map (下瀬谷周辺)"
          ></iframe>
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            ※上記マップは「下瀬谷」周辺エリアを示しています。実際の所在地とは異なります。
          </p>
        </div>
      </div>
      <CTA />
    </div>
  );
};

export default Access;
