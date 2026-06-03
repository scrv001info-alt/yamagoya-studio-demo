import React from 'react';
import { MessageCircleQuestion } from 'lucide-react';
import CTA from '../components/CTA';

const Faq = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <MessageCircleQuestion color="var(--accent-color)" size={32} />
          よくある質問 (FAQ)
        </h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', gap: '0.5rem' }}><span style={{ color: 'var(--accent-color)' }}>Q.</span> 駐車場はありますか？</h3>
            <p style={{ color: 'var(--text-secondary)' }}><strong>A.</strong> はい、普通車1台まで無料で駐車可能な専用スペースがございます。ご利用の際はご予約時に必ずお申し出ください。</p>
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', gap: '0.5rem' }}><span style={{ color: 'var(--accent-color)' }}>Q.</span> 支払い方法は何が使えますか？</h3>
            <p style={{ color: 'var(--text-secondary)' }}><strong>A.</strong> 現在は「現金払い」または「銀行振込（前払い）」に対応しております。クレジットカードは現在準備中です。</p>
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', gap: '0.5rem' }}><span style={{ color: 'var(--accent-color)' }}>Q.</span> まだオケ音源が完成していませんが予約できますか？</h3>
            <p style={{ color: 'var(--text-secondary)' }}><strong>A.</strong> もちろんです！日程だけ先に確保し、音源は前日までにお送りいただければ大丈夫です。</p>
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', gap: '0.5rem' }}><span style={{ color: 'var(--accent-color)' }}>Q.</span> 見学だけでも可能ですか？</h3>
            <p style={{ color: 'var(--text-secondary)' }}><strong>A.</strong> 大歓迎です！スタジオの雰囲気や機材を事前に見ていただくための無料見学も受け付けておりますので、お問い合わせフォームよりお気軽にご連絡ください。</p>
          </div>
        </div>
      </div>
      <CTA />
    </div>
  );
};

export default Faq;
