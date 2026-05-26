import React, { useState } from 'react';
import Calendar from 'react-calendar';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import 'react-calendar/dist/Calendar.css';

const Booking = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    time: '',
    plan: '4時間パック',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here we would typically send the data to a backend or use EmailJS
    console.log('Form submitted:', { date: format(selectedDate, 'yyyy/MM/dd'), ...formData });
    setIsSubmitted(true);
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', time: '', plan: '4時間パック', message: '' });
    }, 3000);
  };

  return (
    <div className="animate-fade-in section">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>予約・お問い合わせ</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem' }}>
          カレンダーから希望日を選択し、必要事項を入力して送信してください。
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '3rem', alignItems: 'flex-start' }}>
          
          {/* Calendar Section */}
          <div className="card">
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', textAlign: 'center' }}>希望日を選択</h2>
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
                  color: white !important;
                  border-radius: 4px;
                }
                .react-calendar__month-view__days__day--neighboringMonth {
                  color: var(--border-color);
                }
              `}
            </style>
            <Calendar 
              onChange={handleDateChange} 
              value={selectedDate}
              minDate={new Date()}
              locale="ja-JP"
            />
            <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: 'var(--surface-light)', borderRadius: '8px' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>選択中の日付:</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
                {format(selectedDate, 'yyyy年MM月dd日 (E)', { locale: ja })}
              </p>
            </div>
          </div>

          {/* Form Section */}
          <div className="card">
            {isSubmitted ? (
              <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h2 style={{ color: '#10b981', marginBottom: '1rem' }}>送信完了</h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                  お問い合わせありがとうございます。<br/>内容を確認の上、担当者よりご連絡いたします。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">お名前・アーティスト名 <span style={{ color: '#ef4444' }}>*</span></label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleInputChange}
                    className="form-control" 
                    required 
                    placeholder="例：山田 太郎"
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">メールアドレス <span style={{ color: '#ef4444' }}>*</span></label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleInputChange}
                    className="form-control" 
                    required 
                    placeholder="例：info@example.com"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">希望時間</label>
                    <input 
                      type="text" 
                      name="time" 
                      value={formData.time} 
                      onChange={handleInputChange}
                      className="form-control" 
                      placeholder="例：13:00〜"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">利用プラン</label>
                    <select 
                      name="plan" 
                      value={formData.plan} 
                      onChange={handleInputChange}
                      className="form-control"
                    >
                      <option value="1時間〜（基本料金）">1時間〜（基本料金）</option>
                      <option value="4時間パック">4時間パック</option>
                      <option value="6時間パック">6時間パック</option>
                      <option value="8時間パック">8時間パック</option>
                      <option value="ロックアウト">ロックアウト(最大11時間)</option>
                      <option value="未定・相談したい">未定・相談したい</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">お問い合わせ内容・備考</label>
                  <textarea 
                    name="message" 
                    value={formData.message} 
                    onChange={handleInputChange}
                    className="form-control" 
                    rows="5"
                    placeholder="録音内容（ボーカル、バンドなど）や、ご質問があればご記入ください。"
                  ></textarea>
                </div>

                <div style={{ marginTop: '2rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}>
                    この内容で送信する
                  </button>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '1rem', textAlign: 'center' }}>
                  ※送信ボタンを押すと、入力されたメールアドレス宛に控えが送信されます（デモ）。
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
