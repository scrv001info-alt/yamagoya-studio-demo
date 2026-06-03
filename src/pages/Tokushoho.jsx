import React from 'react';

const Tokushoho = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>特定商取引法に基づく表記</h1>
        
        <div style={{ color: 'var(--text-primary)', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            （※こちらは仮のページです。後ほど正式な内容に差し替えてください）
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '3rem' }}>
            <tbody>
              <tr>
                <th style={{ width: '30%', padding: '1rem', border: '2px solid var(--border-color)', backgroundColor: 'var(--surface-light)', textAlign: 'left' }}>事業者の名称</th>
                <td style={{ padding: '1rem', border: '2px solid var(--border-color)' }}>光岡企画</td>
              </tr>
              <tr>
                <th style={{ padding: '1rem', border: '2px solid var(--border-color)', backgroundColor: 'var(--surface-light)', textAlign: 'left' }}>事業者の所在地</th>
                <td style={{ padding: '1rem', border: '2px solid var(--border-color)' }}>請求があったら遅滞なく開示します</td>
              </tr>
              <tr>
                <th style={{ padding: '1rem', border: '2px solid var(--border-color)', backgroundColor: 'var(--surface-light)', textAlign: 'left' }}>事業者の連絡先</th>
                <td style={{ padding: '1rem', border: '2px solid var(--border-color)' }}>yamagoyastudio@gmail.com</td>
              </tr>
              <tr>
                <th style={{ padding: '1rem', border: '2px solid var(--border-color)', backgroundColor: 'var(--surface-light)', textAlign: 'left' }}>販売価格</th>
                <td style={{ padding: '1rem', border: '2px solid var(--border-color)' }}>各サービスの案内ページ（料金プラン）に記載</td>
              </tr>
              <tr>
                <th style={{ padding: '1rem', border: '2px solid var(--border-color)', backgroundColor: 'var(--surface-light)', textAlign: 'left' }}>代金の支払時期・方法</th>
                <td style={{ padding: '1rem', border: '2px solid var(--border-color)' }}>原則としてご利用当日に現金にてお支払いください。</td>
              </tr>
              <tr>
                <th style={{ padding: '1rem', border: '2px solid var(--border-color)', backgroundColor: 'var(--surface-light)', textAlign: 'left' }}>キャンセルについて</th>
                <td style={{ padding: '1rem', border: '2px solid var(--border-color)' }}>利用規約に定めるキャンセルポリシーに従います。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Tokushoho;
