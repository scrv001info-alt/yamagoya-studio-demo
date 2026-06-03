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
            本規約は、光岡企画（以下「当スタジオ」）が運営する「山小屋スタジオ」でのレコーディング業務に関し、ご利用されるお客様（以下「お客様」）と当スタジオとの間で遵守すべき事項を定めるものです。
          </p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第1条（適用範囲）</h3>
          <p style={{ marginBottom: '1.5rem' }}>本規約は、山小屋スタジオをレコーディング目的でご利用されるすべてのお客様に適用されます。</p>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第2条（ご予約および料金）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>ご利用のご予約は、当スタジオ指定のフォームまたはご連絡手段にてお願いいたします。</li>
            <li>ご予約確定後のキャンセルにつきましては、第7条に定めるキャンセルポリシーが適用されます。</li>
            <li>ご利用料金は、当スタジオが定めるレコーディング料金表に基づきます。</li>
            <li>お支払いは、原則としてご利用当日に現金にてお願いいたします。</li>
            <li>初回ご利用時に限り、ご予約確定後、事前振込による前払いをお願いする場合がございます。</li>
            <li>法人様でのご利用の場合は、業務内容に応じて別途お見積もりとさせていただきます。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第3条（ご利用時間）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>基本営業時間は10:00〜21:00となります。時間外のご利用につきましては、事前にご相談のうえ対応させていただきます。</li>
            <li>ご利用時間には、機材の準備や片付け、データの書き出し等の時間も含まれます。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第4条（駐車場および送迎）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>お客様1組につき、普通車1台まで無料で駐車いただけます。</li>
            <li>駐車場の利用をご希望される場合は、ご予約時に事前にお申し出ください。</li>
            <li>最寄り駅までの送迎をご希望の場合は、ご予約時にご相談のうえ対応させていただきます。</li>
            <li>当日の状況により、送迎のご要望にお応えできない場合がございますので、あらかじめご了承ください。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第5条（データの取り扱い）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>録音データは、原則としてお客様への納品完了後、30日間保管いたします。</li>
            <li>保管期間を過ぎたデータにつきましては、予告なく削除させていただく場合がございます。</li>
            <li>長期保管やバックアップをご希望される場合は、別途ご相談のうえ有償にて対応いたします。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第6条（機材および設備のご利用）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>スタジオの機材は、原則として当スタジオのスタッフまたは提携エンジニアが操作いたします。</li>
            <li>お客様による機材の直接操作はご遠慮いただいております。</li>
            <li>使用上の過失または不注意により機材や設備に損害が生じた場合、お客様にその損害の賠償をお願いすることがございます。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第7条（キャンセルポリシー）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>キャンセルのご連絡は、お早めに当スタジオまでお願いいたします。</li>
            <li>キャンセル料は以下の通り申し受けます。
              <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                <li>当日〜前日：100%</li>
                <li>2〜3日前：50%</li>
                <li>4日前以前：無料</li>
              </ul>
            </li>
            <li>台風などの天災、その他不可抗力によるキャンセルの場合は、当スタジオの判断によりキャンセル料を免除いたします。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第8条（ご飲食および喫煙）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>スタジオ内でのご飲食は可能ですが、匂いの強いお食事のお持ち込みはご遠慮ください。</li>
            <li>ブース内には、水筒やペットボトルなど蓋付きの飲料のみお持ち込みいただけます。</li>
            <li>スタジオ内は全面禁煙とさせていただいております。また、飲酒もご遠慮ください。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第9条（禁止事項）</h3>
          <p style={{ marginBottom: '1rem' }}>皆様に快適にご利用いただくため、以下の行為を禁止事項とさせていただきます。</p>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>機材や設備の無断使用、またはスタジオ外への持ち出し。</li>
            <li>公序良俗に反する行為、または他のお客様や近隣住民の皆様へご迷惑となる行為。</li>
            <li>当スタジオ内の居住スペースなど、許可のないエリアへの立ち入り。</li>
            <li>不衛生な状態、香水等による過度な匂いを伴う状態、または泥酔状態でのご利用。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第10条（免責事項）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>録音中に発生した予期せぬ機材トラブルや停電など、不可抗力による損害につきましては、当スタジオは責任を負いかねます。</li>
            <li>お客様がお持ち込みになられた機材や貴重品の破損・盗難・紛失等につきましても、当スタジオに故意または重大な過失がある場合を除き、一切の責任を負いかねますので、各自での管理をお願いいたします。</li>
          </ol>

          <h3 style={{ color: 'var(--accent-color)', marginTop: '2.5rem', marginBottom: '1rem' }}>第11条（その他）</h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>本規約に定めのない事項、または疑義が生じた事項につきましては、誠意をもって協議し解決を図るものといたします。</li>
            <li>当スタジオは、必要に応じて本規約の内容を改定する場合がございます。</li>
            <li>改定後の規約につきましては、当スタジオのWebサイト等での告知により効力を生じます。</li>
          </ol>

          <p style={{ marginTop: '3rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
            附記<br/>
            本規約は、2025年10月23日に改定されました。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
