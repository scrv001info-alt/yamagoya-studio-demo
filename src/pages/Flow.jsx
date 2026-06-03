import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import CTA from '../components/CTA';

const Flow = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <CalendarCheck color="var(--accent-color)" size={36} />
          ご利用の流れ
        </h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem', fontSize: '1.2rem' }}>
          ご予約からレコーディング当日、データのお渡しまでのステップをご案内します。
        </p>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', alignItems: 'flex-start' }}>
            <div style={{ backgroundColor: 'var(--accent-color)', color: '#fff', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>1</div>
            <div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>ご予約・お問い合わせ</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>予約フォームのカレンダーより希望日時を選択し、必要事項を記入して送信してください。<br/>「歌ってみたを録りたい」「まだオケ音源がない」などのご相談だけでも大歓迎です！</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', alignItems: 'flex-start' }}>
            <div style={{ backgroundColor: 'var(--surface-light)', color: 'var(--text-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>2</div>
            <div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>事前の打ち合わせ</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>録音内容、使用機材、当日のスケジュールについて事前にすり合わせを行います。カラオケ音源（オケ）の持ち込み形式や、キーの変更などもサポートいたします。</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', alignItems: 'flex-start' }}>
            <div style={{ backgroundColor: 'var(--surface-light)', color: 'var(--text-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>3</div>
            <div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>レコーディング当日</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>機材のセッティングからスタート。アットホームな環境でリラックスして最高のパフォーマンスを発揮してください。ボーカルのピッチ（音程）やタイミング補正も柔軟に行います。</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', marginBottom: '4rem' }}>
            <div style={{ backgroundColor: 'var(--surface-light)', color: 'var(--text-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>4</div>
            <div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>データのお渡し・ご精算</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>ラフミックスを行ったデータをその場でお渡しします（後日の本ミックス納品も可能です）。料金は当日現金でのお支払いとなります。</p>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem', marginBottom: '4rem' }}>
          <Link to="/pricing" className="btn btn-outline" style={{ width: '100%', maxWidth: '300px' }}>料金表を見る</Link>
          <Link to="/booking" className="btn btn-primary" style={{ width: '100%', maxWidth: '300px' }}>空き状況を確認する <ArrowRight size={20}/></Link>
        </div>
      </div>
      <CTA />
    </div>
  );
};

export default Flow;
