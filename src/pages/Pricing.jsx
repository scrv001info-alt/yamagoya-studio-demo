import React from 'react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>料金表</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          ※料金はすべてエンジニア料込み・税込価格です。
        </p>

        <div className="card" style={{ marginBottom: '3rem' }}>
          <h2 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>基本料金</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>¥6,600</span>
            <span style={{ color: 'var(--text-secondary)' }}>/ 1時間あたり (税込)</span>
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            <strong>特典:</strong> 駐車1台無料・最寄り駅まで送迎可能（要予約）
          </p>
        </div>

        <h2 style={{ marginBottom: '1.5rem' }}>長時間パック割</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>長時間でのご利用は、以下のパック料金がお得です。</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="pricing-table">
            <thead>
              <tr>
                <th>利用時間</th>
                <th>合計(税込)</th>
                <th>内容・おすすめ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 'bold' }}>4時間パック</td>
                <td>¥24,200</td>
                <td>シンガー・ナレーション・歌録りなど短時間収録向け</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 'bold' }}>6時間パック</td>
                <td>¥36,300</td>
                <td>バンド録音や複数曲の歌録りに最適</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 'bold' }}>8時間パック</td>
                <td>¥46,200</td>
                <td>本格的な1日収録・集中作業におすすめ</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 'bold' }}>ロックアウト(最大11時間)</td>
                <td>¥55,800</td>
                <td>機材セッティングから仕上げまでを1日で行う長時間利用向け</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          ※利用時間には準備・片付け・データ書き出し等を含みます。<br/>
          ※当日延長はエンジニアの予定により可能な場合のみ対応（延長分は基本料金が適用）。
        </p>

        <div className="card" style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>キャンセルポリシー</h2>
          <table className="pricing-table" style={{ margin: '0' }}>
            <thead>
              <tr>
                <th>キャンセル時期</th>
                <th>キャンセル料</th>
                <th>備考</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>当日〜前日</td>
                <td style={{ color: '#ef4444', fontWeight: 'bold' }}>100%</td>
                <td></td>
              </tr>
              <tr>
                <td>2〜3日前</td>
                <td style={{ color: '#f59e0b', fontWeight: 'bold' }}>50%</td>
                <td></td>
              </tr>
              <tr>
                <td>4日前以前</td>
                <td style={{ color: '#10b981', fontWeight: 'bold' }}>無料</td>
                <td></td>
              </tr>
            </tbody>
          </table>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>
            ※天災や交通障害など、当スタジオがやむを得ないと判断した場合はキャンセル料を免除いたします。
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>法人利用について</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              法人・商用案件でのご利用は、収録内容・規模・用途に応じて別途お見積もりいたします。お気軽にお問い合わせください。
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>お支払方法</h3>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}>当日現金払い</li>
              <li>振込の場合は事前にご相談ください</li>
            </ul>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <Link to="/booking" className="btn btn-primary">予約・お問い合わせへ</Link>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
