import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';

const CTA = () => {
  return (
    <section className="section" style={{ backgroundColor: 'var(--surface-light)', margin: '4rem 0 0 0', padding: '5rem 1rem', textAlign: 'center', borderRadius: 'var(--radius)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '2rem' }}>あなたの最高の1テイクを形に。</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
          プロ仕様の機材とアットホームな空間で、理想の音作りをサポートします。<br />
          スタジオの無料見学や、ちょっとしたご相談だけでも大歓迎です！
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Link to="/booking" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 3rem', width: '100%', maxWidth: '400px', display: 'flex', justifyContent: 'center', gap: '0.5rem', boxShadow: '0 8px 16px rgba(234, 179, 8, 0.3)' }}>
            <CalendarCheck size={24} />
            無料見学・ご予約はこちら
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
