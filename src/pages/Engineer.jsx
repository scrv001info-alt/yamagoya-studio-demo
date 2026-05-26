import React from 'react';
import { Lock } from 'lucide-react';

const Engineer = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container" style={{ maxWidth: '900px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <Lock size={28} color="var(--accent-color)" />
          <h1 style={{ margin: 0 }}>提携エンジニア専用ページ</h1>
        </div>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          本ページは提携エンジニア向けの内部資料です。一般公開はご遠慮ください。<br/>
          （2025年10月23日改定）
        </p>

        {/* 別紙2：提携エンジニア利用料金表 */}
        <div className="card" style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)' }}>別紙2：提携エンジニア利用料金表</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            本表は、光岡企画（甲）が運営する山小屋スタジオにおいて、提携エンジニア（乙）が自身の顧客案件を持ち込み、スタジオを利用する際の料金および支払条件を定めたものです。
          </p>
          
          <h3 style={{ marginBottom: '1rem' }}>第1項 スタジオ利用料金</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            乙が自身の顧客案件を山小屋スタジオで録音する場合、通常料金から消費税分をディスカウントした以下の特別価格（税込）で利用できます。
          </p>
          <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <table className="pricing-table" style={{ margin: '0' }}>
              <thead>
                <tr>
                  <th>利用区分</th>
                  <th>利用時間</th>
                  <th>利用料金（税込）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>基本料金（1時間）</td><td>1時間</td><td style={{ fontWeight: 'bold' }}>¥3,000</td></tr>
                <tr><td>4時間パック</td><td>4時間</td><td style={{ fontWeight: 'bold' }}>¥10,000</td></tr>
                <tr><td>6時間パック</td><td>6時間</td><td style={{ fontWeight: 'bold' }}>¥15,000</td></tr>
                <tr><td>8時間パック</td><td>8時間</td><td style={{ fontWeight: 'bold' }}>¥19,000</td></tr>
                <tr><td>ロックアウト</td><td>〜11時間</td><td style={{ fontWeight: 'bold' }}>¥22,500</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            ※当日延長: 1時間あたり ¥3,000（税込）
          </p>

          <h3 style={{ marginBottom: '1rem' }}>第2項 支払い条件</h3>
          <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>支払方法</strong>: 原則として利用当日に現金で支払います。</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>振込</strong>: 振込を希望する場合は、事前に甲の承諾が必要です。</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>精算</strong>: スタジオ利用後、甲乙双方で利用時間・設備状況を確認した上で精算します。</li>
          </ul>

          <h3 style={{ marginBottom: '1rem' }}>第3項 備考</h3>
          <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>エンジニア報酬</strong>: 上記はスタジオ使用料のみであり、エンジニア報酬は乙が自由に設定可能です。</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>キャンセル</strong>: 顧客都合によるキャンセルは、山小屋スタジオ「レコーディング利用規約」に準じます。</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>機材・操作</strong>: 機材の取り扱いおよび操作権限は、各契約書の定めに準じます。</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>適用根拠</strong>: 本表は、提携エンジニア契約書（提携A）第9条、または提携エンジニア契約書（提携B）第3条に基づき適用されます。</li>
          </ul>
        </div>

        {/* 別紙1：録音業務報酬内訳表 */}
        <div className="card" style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)' }}>別紙1：録音業務報酬内訳表</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            本表は、光岡企画（甲）が運営する山小屋スタジオにおいて、甲が顧客から受けた録音業務を提携エンジニア（乙）が担当する際の報酬額および支払条件を定めるものです。
          </p>

          <h3 style={{ marginBottom: '1rem' }}>第1項 報酬額</h3>
          <ol style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>乙の基本報酬は、録音業務1時間あたり <strong>¥3,300（税込）</strong>とします。</li>
            <li style={{ marginBottom: '0.5rem' }}>ただし、顧客がパック料金にてスタジオを利用した場合、乙の報酬は次の通りとします。</li>
          </ol>
          <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <table className="pricing-table" style={{ margin: '0' }}>
              <thead>
                <tr>
                  <th>パック区分</th>
                  <th>稼働時間</th>
                  <th>乙の報酬（税込）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>4時間パック</td><td>4時間</td><td style={{ fontWeight: 'bold' }}>¥13,200</td></tr>
                <tr><td>6時間パック</td><td>6時間</td><td style={{ fontWeight: 'bold' }}>¥19,800</td></tr>
                <tr><td>8時間パック</td><td>8時間</td><td style={{ fontWeight: 'bold' }}>¥25,300</td></tr>
                <tr><td>ロックアウト</td><td>〜11時間</td><td style={{ fontWeight: 'bold' }}>¥30,800</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            ※当日延長が発生した場合は、1時間あたり <strong>¥3,300（税込）</strong>を追加支給します。
          </p>

          <h3 style={{ marginBottom: '1rem' }}>第2項 支払い条件</h3>
          <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>顧客からの料金を甲が受領した後、当日現金で乙に支払います。</li>
            <li style={{ marginBottom: '0.5rem' }}>顧客からの入金が振込の場合、甲は入金確認後5日以内に乙へ送金します。</li>
            <li style={{ marginBottom: '0.5rem' }}>支払い時には、各セッションの稼働時間および作業内容を双方で確認します。</li>
          </ul>

          <h3 style={{ marginBottom: '1rem' }}>第3項 キャンセル時の報酬</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            顧客都合によるキャンセルが発生した場合、乙の報酬は以下の通りとします。
          </p>
          <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
            <table className="pricing-table" style={{ margin: '0' }}>
              <thead>
                <tr>
                  <th>キャンセル時期</th>
                  <th>乙への支払報酬 備考</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>当日～前日</td><td>予定報酬の100%</td></tr>
                <tr><td>2～3日前</td><td>予定報酬の50%</td></tr>
                <tr><td>4日前以前</td><td>なし</td></tr>
              </tbody>
            </table>
          </div>

          <h3 style={{ marginBottom: '1rem' }}>第4項 備考</h3>
          <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>報酬の対象となる業務時間は、顧客のスタジオ利用時間に準じます。</li>
            <li style={{ marginBottom: '0.5rem' }}>顧客都合によるキャンセル時の報酬発生条件は、本表第3項および「レコーディング利用規約」に準じます。</li>
            <li style={{ marginBottom: '0.5rem' }}>本表は、提携エンジニア契約書（提携A）の第3条に基づき、乙への報酬計算の基準として適用されます。</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Engineer;
