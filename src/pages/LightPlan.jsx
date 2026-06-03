import React from 'react';
import { Link } from 'react-router-dom';
import { Mic2, Clock, Sparkles, CheckCircle2, Music, Headphones } from 'lucide-react';
import CTA from '../components/CTA';

const LightPlan = () => {
  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="section" style={{ 
        position: 'relative', 
        padding: '6rem 0',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, var(--surface-color) 0%, #fff 100%)'
      }}>
        {/* Background Decorative Element */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', zIndex: 0 }}>
          <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '500px', height: '500px', borderRadius: '50%', background: 'var(--accent-color)', opacity: '0.05', filter: 'blur(60px)' }}></div>
          <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '400px', height: '400px', borderRadius: '50%', background: '#3b82f6', opacity: '0.05', filter: 'blur(60px)' }}></div>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--accent-color)', color: '#fff', padding: '0.5rem 1rem', borderRadius: '2rem', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                <Sparkles size={16} /> 歌い手・VTuber応援
              </div>
              <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>
                最高の一発を、<br />
                <span style={{ color: 'var(--accent-color)' }}>もっと身近に。</span>
              </h1>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
                「歌ってみた」を始めたい方、コスパ良くサクッと録りたい方へ。<br />
                プロ機材と極上の空間を、圧倒的なコストパフォーマンスで。
              </p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '2rem', padding: '1.5rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '2px solid var(--accent-color)' }}>
                <div>
                  <div style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>ライトプラン（RECのみ）</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--text-primary)' }}>11,000</span>
                    <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>円（税込） / 3時間</span>
                  </div>
                </div>
              </div>
              <Link to="/booking?plan=light" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
                このプランで予約する
              </Link>
            </div>
            
            <div style={{ position: 'relative' }}>
              <img 
                src="/images/utaite_light_plan_banner.png" 
                alt="Utaite Light Plan" 
                style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div style={{ display: 'none', width: '100%', aspectRatio: '4/3', backgroundColor: '#e2e8f0', borderRadius: '1rem', alignItems: 'center', justifyContent: 'center' }}>
                <Mic2 size={64} color="var(--text-secondary)" opacity={0.5} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>ライトプランの3つの特徴</h2>
          <div className="grid-cards">
            <div className="card" style={{ padding: '2.5rem' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(217, 119, 87, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Clock size={32} color="var(--accent-color)" />
              </div>
              <h3 style={{ marginBottom: '1rem' }}>たっぷり3時間</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                準備や撤収を含めても、納得いくまで何度もテイクを重ねられる余裕の3時間枠。「初めてのスタジオで緊張する…」という方にも安心の長さです。
              </p>
            </div>
            <div className="card" style={{ padding: '2.5rem' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(217, 119, 87, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Mic2 size={32} color="var(--accent-color)" />
              </div>
              <h3 style={{ marginBottom: '1rem' }}>プロ仕様の機材</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                U87Aiなどのハイエンドマイクやこだわりのアウトボードを、通常プランと全く同じようにご利用いただけます。妥協のない音質を保証します。
              </p>
            </div>
            <div className="card" style={{ padding: '2.5rem' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(217, 119, 87, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Music size={32} color="var(--accent-color)" />
              </div>
              <h3 style={{ marginBottom: '1rem' }}>専任エンジニアサポート</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                機材のセッティングから録音のディレクションまで、スタジオ専属エンジニアの<strong>「しんしゃん」</strong>がフルサポート。機材の知識が全くなくても大丈夫です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mix Option Explanation */}
      <section className="section" style={{ backgroundColor: 'var(--surface-color)' }}>
        <div className="container">
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
              <Headphones color="var(--accent-color)" />
              Mixもまるっとお願いしたい方へ
            </h2>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
              録音後のピッチ補正やMix、マスタリングまでの一貫制作も承っております。<br/>
              お好みのエンジニアを指名して、あなただけの作品を完成させましょう。
            </p>

            <div style={{ background: '#fff', borderRadius: '1rem', padding: '2rem', marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', textAlign: 'center' }}>料金の仕組み</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px dashed var(--border-color)' }}>
                  <div style={{ fontWeight: 'bold' }}>ライトプラン（REC・3h）</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>11,000円（税込）</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div style={{ background: 'var(--surface-color)', padding: '0.25rem 1rem', borderRadius: '1rem', fontSize: '0.9rem' }}>➕</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>指名エンジニアのMix料金</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>※エンジニアにより異なります</div>
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>各エンジニア料金</div>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                現在所属しているエンジニアの実績や料金は、一覧ページからご確認いただけます。
              </p>
              <Link to="/engineers" className="btn btn-outline">
                エンジニア一覧を見る
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ specific to Light Plan */}
      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>よくある質問（ライトプラン編）</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { q: '当日の持ち物は何が必要ですか？', a: '【必須】オフボーカル音源（USBメモリ、またはスマホ/PCに保存）、歌詞カード（ご自身の書き込み用など）。【推奨】お飲み物（蓋付き推奨）、データ持ち帰り用のUSBメモリ。' },
              { q: 'データの受け渡しはどのようになりますか？', a: '収録後、その場でご持参いただいたUSBメモリにお入れしてお渡しするか、ギガファイル便等のクラウドストレージを利用して後日オンラインで送付いたします。' },
              { q: '「RECのみ」とはどこまでの作業が含まれますか？', a: '録音した「生データ（RAWデータ）」のお渡しとなります。ピッチ補正（音程直し）やノイズ除去、タイミング補正が必要な場合は「Mixオプション」をご利用ください。' },
              { q: '通常のプランと何が違いますか？', a: '通常の「4時間パック」等と比較して、歌ってみたやボイス収録に特化した3時間のコンパクトなパッケージとなっています。機材やサービス品質に一切の違いはありません。' },
              { q: '友達と一緒に録音することは可能ですか？', a: 'はい、可能です。3時間の中で、交代で録音していただくことができます。複数人でのご利用でも料金は変わりません。' },
              { q: 'Mixは自分で行うので、録音データだけ持ち帰れますか？', a: 'もちろん可能です！収録後、パラデータ（WAV等）でお渡しいたしますのでご安心ください。' }
            ].map((faq, i) => (
              <div key={i} className="card" style={{ padding: '1.5rem' }}>
                <h4 style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--accent-color)' }}>Q.</span>
                  {faq.q}
                </h4>
                <p style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <span style={{ color: '#3b82f6' }}>A.</span>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />

      {/* Mobile Sticky Booking Button */}
      <div className="mobile-sticky-cta" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '1rem', background: '#fff', borderTop: '1px solid var(--border-color)', boxShadow: '0 -4px 10px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 100 }}>
        <div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>ライトプラン</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-primary)' }}>11,000円<span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>（税込）</span></div>
        </div>
        <Link to="/booking?plan=light" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', margin: 0 }}>
          予約する
        </Link>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 769px) {
          .mobile-sticky-cta {
            display: none !important;
          }
        }
      `}} />
    </div>
  );
};

export default LightPlan;
