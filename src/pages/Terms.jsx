import React from 'react';

const Terms = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>レコーディング利用規約</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          （2025年10月23日改定）
        </p>

        <div style={{ color: 'var(--text-primary)', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '2rem' }}>
            本規約は、光岡企画（以下「当スタジオ」という）が運営する「山小屋スタジオ」におけるレコーディング業務利用に関し、利用者（以下「顧客」という）と当スタジオの間で遵守すべき事項を定めるものである。
          </p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第1条（適用範囲）</h3>
          <p style={{ marginBottom: '1.5rem' }}>本規約は、山小屋スタジオをレコーディング目的で利用するすべての顧客に適用される。</p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第2条（予約および料金）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>利用予約は、当スタジオ指定のフォームまたは連絡手段により行うものとする。</li>
            <li>予約確定後のキャンセルについては、第7条に定めるキャンセルポリシーに従う。</li>
            <li>利用料金は当スタジオの定めるレコーディング料金表による。</li>
            <li>支払いは、原則として利用当日に現金で行う。</li>
            <li>初回利用時に限り、予約確定後、事前振込による前払いをお願いする場合がある。</li>
            <li>法人による利用の場合は、業務内容に応じて別途見積もりとする。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第3条（利用時間）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>基本営業時間は10:00〜21:00とし、時間外利用については事前に相談のうえ対応する。</li>
            <li>利用時間には、機材の準備・片付け・データ書き出し等の時間を含む。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第4条（駐車場および送迎）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>顧客1組につき、普通車1台まで無料で駐車可能とする。</li>
            <li>駐車場の利用を希望する場合は、予約時に事前申告するものとする。</li>
            <li>最寄り駅までの送迎を希望する場合は、予約時に相談のうえ対応する。</li>
            <li>送迎は当日の状況により対応できない場合がある。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第5条（データの取り扱い）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>録音データは、原則として顧客への納品完了後30日間保管する。</li>
            <li>保管期間を過ぎたデータについては、予告なく削除される場合がある。</li>
            <li>長期保管やバックアップを希望する場合は、別途相談のうえ有償で対応する。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第6条（機材および設備の利用）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>スタジオの機材は、原則として当スタジオまたは提携エンジニアが操作する。</li>
            <li>顧客による機材の直接操作は認めない。</li>
            <li>使用上の過失または不注意により機材・設備に損害を与えた場合、顧客はその損害を賠償する責任を負う。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第7条（キャンセルポリシー）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>キャンセルの連絡は、速やかに当スタジオまで行うものとする。</li>
            <li>以下の通りキャンセル料を申し受ける。
              <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                <li>当日〜前日：100%</li>
                <li>2〜3日前：50%</li>
                <li>4日前以前：無料</li>
              </ul>
            </li>
            <li>台風などの天災その他不可抗力による場合は、当スタジオの判断によりキャンセル料を免除する。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第8条（飲食および喫煙）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>スタジオ内での飲食は可能とするが、匂いの強い食品等の持ち込みは控えること。</li>
            <li>ブース内には、水筒・ペットボトルなど蓋付き飲料のみ持ち込み可能とする。</li>
            <li>スタジオ内での飲酒および喫煙は一切禁止とする。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第9条（禁止事項）</h3>
          <p style={{ marginBottom: '1rem' }}>以下の行為を禁止する。</p>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>機材・設備の無断使用または持ち出し。</li>
            <li>公序良俗に反する行為、または他の利用者・近隣住民に迷惑を及ぼす行為。</li>
            <li>居住スペースへの許可のない立ち入り。</li>
            <li>不衛生または飲食・香水などによる過度な体臭を伴う状態、泥酔状態での利用。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第10条（免責事項）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>録音中に発生した機材トラブルや停電等、不可抗力による損害について当スタジオは責任を負わない。</li>
            <li>顧客の持ち込み機材・貴重品の破損・盗難・紛失等について、当スタジオは一切の責任を負わない。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第11条（その他）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>本規約に定めのない事項、または疑義が生じた事項は、誠意をもって協議し解決する。</li>
            <li>当スタジオは、必要に応じて本規約の内容を改定することができる。</li>
            <li>改定後の規約は、当スタジオの掲示または公式告知により効力を生じる。</li>
          </ol>

          <p style={{ marginTop: '3rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
            附記<br/>
            本規約は、2025年10月23日に改定された。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
