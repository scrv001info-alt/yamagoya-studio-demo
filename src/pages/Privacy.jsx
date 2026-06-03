import React from 'react';

const Privacy = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>プライバシーポリシー</h1>
        
        <div style={{ color: 'var(--text-primary)', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '2rem' }}>
            光岡企画（以下「当方」）は、山小屋スタジオ（以下「当スタジオ」）の運営において、お客様の個人情報の保護を重要な責務であると認識し、以下の通りプライバシーポリシーを定めます。
          </p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>1. 個人情報の取得について</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            当方は、ご予約やお問い合わせの際に、氏名、メールアドレス、電話番号、SNSアカウント等の個人情報を取得する場合があります。これらの情報は適法かつ公正な手段により取得します。
          </p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>2. 個人情報の利用目的</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            取得した個人情報は、以下の目的で利用いたします。
          </p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>ご予約の確認、スケジュール調整、およびスタジオ利用に関するご連絡のため</li>
            <li>お問い合わせに対する回答のため</li>
            <li>緊急時のご連絡や、お忘れ物等のご案内のため</li>
            <li>当スタジオのサービス向上を目的とした統計データの作成のため</li>
          </ul>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>3. 個人情報の第三者提供について</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            当方は、お客様よりお預かりした個人情報を適切に管理し、次のいずれかに該当する場合を除き、個人情報を第三者に開示・提供いたしません。
          </p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>お客様の同意がある場合</li>
            <li>法令に基づき開示することが必要である場合</li>
            <li>人の生命、身体または財産の保護のために必要であり、本人の同意を得ることが困難である場合</li>
          </ul>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>4. 録音データの取り扱いについて</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            レコーディング時に作成された音声データや楽曲データは、お客様の重要な資産として厳重に管理し、お客様の許可なく外部へ公開・提供することはありません。データの保管期間につきましては、利用規約の定めに従います。
          </p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>5. 個人情報の安全管理</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            当方は、個人情報の漏洩、紛失、改ざんを防止するため、必要かつ適切な安全管理措置を講じます。
          </p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>6. プライバシーポリシーの変更</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            本ポリシーの内容は、法令の変更等に伴い、ユーザーに通知することなく変更されることがあります。変更後のプライバシーポリシーは、本ウェブサイトに掲載したときから効力を生じるものとします。
          </p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>7. お問い合わせ窓口</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            本ポリシーに関するお問い合わせは、以下の窓口までお願いいたします。<br/>
            運営：光岡企画<br/>
            Email：yamagoyastudio@gmail.com
          </p>

          <p style={{ marginTop: '3rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
            制定日：2026年5月27日
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
