import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Calendar from 'react-calendar';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import 'react-calendar/dist/Calendar.css';
import { User, Music, MessageSquare, CalendarCheck, List, AlertCircle } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { defaultLightPlanSlots, defaultEngineersData } from '../data/defaultData';

const Booking = () => {
  const location = useLocation();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [lightPlanSlots] = useLocalStorage('studio_light_plan_slots', defaultLightPlanSlots);
  const [engineers] = useLocalStorage('studio_engineers_v6', defaultEngineersData);
  const mixEngineers = engineers.filter(eng => eng.roles.includes('mix'));
  
  const [formData, setFormData] = useState({
    plan: '4時間パック',
    lightPlanDate: '',
    preferredDate1Date: '',
    preferredDate1Time: '',
    preferredDate2Date: '',
    preferredDate2Time: '',
    preferredDate3Date: '',
    preferredDate3Time: '',
    name: '',
    email: '',
    twitterId: '',
    contactMethod: 'メール',
    time: '',
    songTitle: '',
    vocalKey: '',
    referenceSong: '',
    message: '',
    mixEngineer: '依頼しない (RECのみ)',
    mixPlan: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('plan') === 'light') {
      setTimeout(() => {
        setFormData(prev => ({ ...prev, plan: 'ライトプラン(3時間)' }));
      }, 0);
    }
  }, [location]);

  const handleDateChange = (date) => {
    setSelectedDate(date);
    
    // Automatically set the light plan slot time if a date is selected
    if (formData.plan === 'ライトプラン(3時間)') {
      const dateStr = format(date, 'yyyy-MM-dd');
      const slot = lightPlanSlots.find(s => s.date === dateStr);
      if (slot) {
        setFormData(prev => ({ ...prev, lightPlanDate: `${format(date, 'yyyy年MM月dd日(E)', { locale: ja })} ${slot.time}` }));
      }
    }
  };

  const tileContentLightPlan = ({ date, view }) => {
    if (view === 'month') {
      const dateStr = format(date, 'yyyy-MM-dd');
      const isAvailable = lightPlanSlots.some(s => s.date === dateStr);
      return (
        <div style={{ marginTop: '0.25rem', fontSize: '1.2rem', fontWeight: 'bold', color: isAvailable ? '#10b981' : 'transparent' }}>
          {isAvailable ? '〇' : ''}
        </div>
      );
    }
  };

  const tileDisabledLightPlan = ({ date, view }) => {
    if (view === 'month') {
      const dateStr = format(date, 'yyyy-MM-dd');
      return !lightPlanSlots.some(s => s.date === dateStr);
    }
    return false;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', { date: format(selectedDate, 'yyyy/MM/dd'), ...formData });
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        twitterId: '',
        contactMethod: 'メール',
        time: '',
        plan: '4時間パック',
        songTitle: '',
        vocalKey: '',
        referenceSong: '',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="animate-fade-in section">
      <div className="container" style={{ maxWidth: '900px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>予約・お問い合わせ</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem' }}>
          まずはカレンダーから希望日を選択し、続いて詳細をご入力ください。
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          
          {/* STEP 1: Plan Selection */}
          <section>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span style={{ backgroundColor: 'var(--accent-color)', color: 'var(--text-primary)', padding: '0.4rem 1.5rem', borderRadius: '999px', fontWeight: '900', fontSize: '1.1rem', display: 'inline-block', marginBottom: '1rem', border: '3px solid var(--border-color)', boxShadow: '4px 4px 0px var(--border-color)' }}>
                STEP 1
              </span>
              <h2 style={{ fontSize: '1.8rem', margin: '0 0 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <List color="var(--accent-color)" />
                ご利用プランの選択
              </h2>
            </div>
            
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
              <select id="plan-step1" name="plan" value={formData.plan} onChange={handleInputChange} required style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', border: '2px solid var(--accent-color)', backgroundColor: 'var(--surface-color)', color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                <option value="基本料金(1時間)">基本料金(1時間) - ¥6,600（税込）</option>
                <option value="4時間パック">通常: 4時間パック - ¥24,200（税込）</option>
                <option value="6時間パック">通常: 6時間パック - ¥36,300（税込）</option>
                <option value="8時間パック">通常: 8時間パック - ¥46,200（税込）</option>
                <option value="ロックアウト">通常: ロックアウト(最大11h) - ¥55,800（税込）</option>
                <option value="ライトプラン(3時間)">【歌い手/VTuber向】ライトプラン(3h) - ¥11,000（税込）</option>
                <option value="未定・相談したい">未定・相談したい</option>
              </select>
            </div>
          </section>

          {/* STEP 2: Date Selection (Dynamic) */}
          <section>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span style={{ backgroundColor: 'var(--accent-color)', color: 'var(--text-primary)', padding: '0.4rem 1.5rem', borderRadius: '999px', fontWeight: '900', fontSize: '1.1rem', display: 'inline-block', marginBottom: '1rem', border: '3px solid var(--border-color)', boxShadow: '4px 4px 0px var(--border-color)' }}>
                STEP 2
              </span>
              <h2 style={{ fontSize: '1.8rem', margin: '0 0 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <CalendarCheck color="var(--accent-color)" />
                希望日を選択
              </h2>
            </div>

            <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
              {formData.plan === 'ライトプラン(3時間)' ? (
                <div>
                  <style>
                    {`
                    .react-calendar {
                      width: 100%;
                      background: transparent;
                      border: none;
                      font-family: inherit;
                      color: var(--text-primary);
                    }
                    .react-calendar button {
                      color: var(--text-primary);
                    }
                    .react-calendar__navigation button:enabled:hover,
                    .react-calendar__navigation button:enabled:focus {
                      background-color: var(--surface-light);
                    }
                    .react-calendar__month-view__days__day--weekend {
                      color: #ef4444;
                    }
                    .react-calendar__tile:enabled:hover,
                    .react-calendar__tile:enabled:focus {
                      background-color: var(--surface-light);
                      border-radius: 4px;
                    }
                    .react-calendar__tile--now {
                      background: rgba(217, 119, 6, 0.2);
                      border-radius: 4px;
                    }
                    .react-calendar__tile--active {
                      background: var(--accent-color) !important;
                      color: var(--text-primary) !important;
                      font-weight: bold;
                      border-radius: 4px;
                    }
                    .react-calendar__month-view__days__day--neighboringMonth {
                      color: var(--border-color);
                      opacity: 0.5;
                    }
                  `}
                  </style>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', background: 'rgba(217, 119, 87, 0.1)', padding: '1rem', borderRadius: '0.5rem', borderLeft: '4px solid var(--accent-color)' }}>
                    ライトプランは小屋長（しんしゃん）が専任で担当いたします。<br/>カレンダーの<strong>「〇」がついている日程（空き枠）</strong>を選択してください。
                  </p>
                  
                  <div style={{ marginBottom: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', padding: '1rem' }}>
                    <Calendar 
                      onChange={handleDateChange} 
                      value={selectedDate}
                      minDate={new Date()}
                      locale="ja-JP"
                      calendarType="gregory"
                      tileContent={tileContentLightPlan}
                      tileDisabled={tileDisabledLightPlan}
                    />
                  </div>
                  
                  {formData.lightPlanDate ? (
                    <div className="animate-fade-in" style={{ padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '0.5rem', border: '1px solid #10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CalendarCheck color="#10b981" />
                      <div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>選択された枠:</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{formData.lightPlanDate}</div>
                      </div>
                    </div>
                  ) : (
                    <div style={{ padding: '1rem', backgroundColor: 'var(--surface-color)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                      <AlertCircle size={20} /> カレンダーから空いている日程を選択してください
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', background: 'rgba(217, 119, 87, 0.1)', padding: '1rem', borderRadius: '0.5rem', borderLeft: '4px solid var(--accent-color)' }}>
                    通常プランは提携エンジニアを含めスケジュール調整を行います。<br/>第1希望〜第3希望の日時をご入力ください。
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <label className="form-label" style={{ fontWeight: 'bold' }}>第1希望日時 <span style={{ color: '#ef4444' }}>*</span></label>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <input type="date" name="preferredDate1Date" value={formData.preferredDate1Date} onChange={handleInputChange} className="form-control" required style={{ flex: '1 1 150px' }} />
                        <input type="text" name="preferredDate1Time" value={formData.preferredDate1Time} onChange={handleInputChange} placeholder="時間帯 (例: 13:00〜18:00頃)" className="form-control" style={{ flex: '2 1 200px' }} />
                      </div>
                    </div>
                    <div>
                      <label className="form-label" style={{ fontWeight: 'bold' }}>第2希望日時</label>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <input type="date" name="preferredDate2Date" value={formData.preferredDate2Date} onChange={handleInputChange} className="form-control" style={{ flex: '1 1 150px' }} />
                        <input type="text" name="preferredDate2Time" value={formData.preferredDate2Time} onChange={handleInputChange} placeholder="時間帯 (例: 午前中)" className="form-control" style={{ flex: '2 1 200px' }} />
                      </div>
                    </div>
                    <div>
                      <label className="form-label" style={{ fontWeight: 'bold' }}>第3希望日時</label>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <input type="date" name="preferredDate3Date" value={formData.preferredDate3Date} onChange={handleInputChange} className="form-control" style={{ flex: '1 1 150px' }} />
                        <input type="text" name="preferredDate3Time" value={formData.preferredDate3Time} onChange={handleInputChange} placeholder="時間帯 (例: 終日可能)" className="form-control" style={{ flex: '2 1 200px' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* STEP 3: Form Section */}
          <section>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span style={{ backgroundColor: 'var(--accent-color)', color: 'var(--text-primary)', padding: '0.4rem 1.5rem', borderRadius: '999px', fontWeight: '900', fontSize: '1.1rem', display: 'inline-block', marginBottom: '1rem', border: '3px solid var(--border-color)', boxShadow: '4px 4px 0px var(--border-color)' }}>
                STEP 3
              </span>
              <h2 style={{ fontSize: '1.8rem', margin: 0 }}>詳細の入力</h2>
            </div>

            <div className="card" style={{ padding: '3rem' }}>
              {isSubmitted ? (
              <div className="animate-fade-in" style={{ textAlign: 'center', padding: '6rem 0' }}>
                <h2 style={{ color: '#10b981', marginBottom: '1rem' }}>送信完了しました！</h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                  お問い合わせありがとうございます。<br/>内容を確認の上、担当者よりご希望の連絡手段にてご連絡いたします。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                
                {/* 1. 基本情報 */}
                <section style={{ marginBottom: '3rem' }}>
                  <h3 style={{ borderBottom: '3px dashed var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <User size={24} color="var(--accent-color)" /> 基本情報
                  </h3>
                  
                  <div className="form-group">
                    <label className="form-label">活動名 / お名前 <span style={{ color: '#ef4444' }}>*</span></label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="form-control" required placeholder="例：山田 太郎 / アーティスト名" />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">メールアドレス <span style={{ color: '#ef4444' }}>*</span></label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="form-control" required placeholder="例：info@example.com" />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">Twitter ID / Discord ID</label>
                      <input type="text" name="twitterId" value={formData.twitterId} onChange={handleInputChange} className="form-control" placeholder="例：@shinshan810 または ユーザー名" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">希望する連絡手段</label>
                      <select name="contactMethod" value={formData.contactMethod} onChange={handleInputChange} className="form-control">
                        <option value="メール">メール</option>
                        <option value="Twitter DM">Twitter DM</option>
                        <option value="Discord">Discord</option>
                      </select>
                    </div>
                  </div>
                </section>

                {/* 2. 楽曲・プラン情報 */}
                <section style={{ marginBottom: '3rem' }}>
                  <h3 style={{ borderBottom: '3px dashed var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Music size={24} color="var(--accent-color)" /> 楽曲・プラン情報
                  </h3>



                  <div className="form-group">
                    <label className="form-label">曲名</label>
                    <input type="text" name="songTitle" value={formData.songTitle} onChange={handleInputChange} className="form-control" placeholder="例：オリジナル曲「星の唄」" />
                  </div>

                  {formData.plan === 'ライトプラン(3時間)' && (
                    <div className="form-group" style={{ backgroundColor: 'rgba(217, 119, 87, 0.05)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--accent-color)' }}>
                      <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                        Mix / マスタリングの追加オプション
                      </label>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        ライトプランは「RECのみ」のプランですが、オプションで提携エンジニアにMixをご依頼いただけます。
                      </p>
                      <select name="mixEngineer" value={formData.mixEngineer} onChange={(e) => {
                          handleInputChange(e);
                          setFormData(prev => ({ ...prev, mixPlan: '' }));
                        }} className="form-control" style={{ fontWeight: 'bold' }}>
                        <option value="依頼しない (RECのみ)">依頼しない (ご自身でMix手配 / データ持ち帰り)</option>
                        {mixEngineers.map(eng => (
                          <option key={eng.id} value={eng.id.toString()}>
                            {eng.name} に依頼する
                          </option>
                        ))}
                      </select>

                      {formData.mixEngineer && formData.mixEngineer !== "依頼しない (RECのみ)" && (
                        <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                          <label className="form-label" style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>ご希望のプランを選択してください</label>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                            {(() => {
                              const selectedEng = engineers.find(e => e.id.toString() === formData.mixEngineer);
                              if (!selectedEng || !selectedEng.pricing) return <p>プラン情報がありません</p>;
                              
                              const plans = [];
                              if (selectedEng.pricing.standard?.enabled) plans.push({ key: 'standard', ...selectedEng.pricing.standard });
                              if (selectedEng.pricing.oneChorus?.enabled) plans.push({ key: 'oneChorus', ...selectedEng.pricing.oneChorus });
                              if (selectedEng.pricing.shortVideo?.enabled) plans.push({ key: 'shortVideo', ...selectedEng.pricing.shortVideo });

                              return plans.map(p => (
                                <label key={p.key} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                  <input 
                                    type="radio" 
                                    name="mixPlan" 
                                    value={p.key} 
                                    checked={formData.mixPlan === p.key}
                                    onChange={handleInputChange}
                                    style={{ accentColor: 'var(--accent-color)', width: '18px', height: '18px' }}
                                    required
                                  />
                                  <span>{p.name} - {p.price.toLocaleString()}円</span>
                                </label>
                              ));
                            })()}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">歌唱キー</label>
                      <input type="text" name="vocalKey" value={formData.vocalKey} onChange={handleInputChange} className="form-control" placeholder="例：原キー、+2 など" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">参考曲</label>
                      <input type="text" name="referenceSong" value={formData.referenceSong} onChange={handleInputChange} className="form-control" placeholder="例：〇〇の××という曲のような雰囲気" />
                    </div>
                  </div>
                </section>

                {/* 3. その他・お支払い */}
                <section style={{ marginBottom: '2rem' }}>
                  <h3 style={{ borderBottom: '3px dashed var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MessageSquare size={24} color="var(--accent-color)" /> その他
                  </h3>

                  <div className="form-group">
                    <label className="form-label">ご要望・ご質問・特記事項など</label>
                    <textarea 
                      name="message" 
                      value={formData.message} 
                      onChange={handleInputChange}
                      className="form-control" 
                      rows="5"
                      placeholder="その他、事前に伝えておきたいことやご質問があればご自由にご記入ください。"
                    ></textarea>
                  </div>

                  <div style={{ backgroundColor: 'var(--surface-light)', padding: '1rem', borderRadius: '8px', border: '2px solid var(--accent-color)' }}>
                    <p style={{ margin: 0, fontWeight: 'bold', color: 'var(--text-primary)', textAlign: 'center' }}>
                      ※お支払いは「当日現金払い」のみとなります。
                    </p>
                  </div>
                </section>

                <div style={{ marginTop: '3rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.2rem', padding: '1.25rem', boxShadow: '6px 6px 0px var(--border-color)' }}>
                    この内容で予約・問い合わせる
                  </button>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '1rem', textAlign: 'center' }}>
                  ※送信ボタンを押すと、入力されたメールアドレス宛に控えが送信されます（デモ）。
                </p>
              </form>
            )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Booking;
