import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { defaultBookings, defaultLightPlanSlots } from '../../data/defaultData';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useAvailability } from '../../hooks/useAvailability';

const StudioCalendarAdmin = () => {
  const [bookings] = useLocalStorage('studio_bookings', defaultBookings);
  const [lightPlanSlots, setLightPlanSlots] = useLocalStorage('studio_light_plan_slots', defaultLightPlanSlots);
  const { toggleBlockDate, blockedDates } = useAvailability();
  
  const [newSlotTime, setNewSlotTime] = useState('13:00');
  const [currentDate, setCurrentDate] = useState(new Date('2026-06-01'));
  const [selectedDate, setSelectedDate] = useState('2026-06-01');

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return { bg: '#fef3c7', text: '#d97706', label: '未対応' };
      case 'confirmed': return { bg: '#dbeafe', text: '#2563eb', label: '確定' };
      case 'completed': return { bg: '#dcfce3', text: '#166534', label: '完了' };
      default: return { bg: '#f3f4f6', text: '#374151', label: '不明' };
    }
  };

  const formatDateString = (y, m, d) => {
    if (!d) return null;
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${y}-${mm}-${dd}`;
  };

  const handleQuickAddLightPlan = () => {
    if (!selectedDate || !newSlotTime) return;
    const [h, m] = newSlotTime.split(':').map(Number);
    if (h < 10 || h > 19) {
      alert('開始時間は営業時間内（10:00〜19:00）で指定してください。');
      return;
    }
    const endH = h + 3;
    const timeString = `${newSlotTime} - ${String(endH).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    
    const filtered = lightPlanSlots.filter(s => s.date !== selectedDate);
    const newSlots = [...filtered, { date: selectedDate, time: timeString }];
    newSlots.sort((a, b) => new Date(a.date) - new Date(b.date));
    setLightPlanSlots(newSlots);
  };

  const removeLightPlanSlot = (index) => {
    if (window.confirm('この空き枠を削除してもよろしいですか？')) {
      setLightPlanSlots(lightPlanSlots.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CalendarIcon color="var(--accent-color)" /> カレンダー・定休管理
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            スタジオ全体の定休日設定と、しんしゃんの受注可否（ライトプラン枠）を設定します。
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        
        {/* Left: Calendar */}
        <div className="card" style={{ padding: '1.5rem', flex: '1 1 700px', minWidth: '600px' }}>
          <div className="admin-calendar-month-wrapper" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <button onClick={prevMonth} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'flex', alignItems: 'center', color: 'var(--text-primary)' }}>
            <ChevronLeft size={28} />
          </button>
          <h2 className="admin-calendar-month-title" style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>{year}年 {month + 1}月</h2>
          <button onClick={nextMonth} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'flex', alignItems: 'center', color: 'var(--text-primary)' }}>
            <ChevronRight size={28} />
          </button>
        </div>

        <div className="admin-calendar-wrapper" style={{ paddingBottom: '1rem' }}>
          <div className="admin-calendar-grid" style={{ width: '100%' }}>
            <div className="admin-calendar-header" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.25rem', marginBottom: '0.5rem', textAlign: 'center', fontWeight: 'bold', fontSize: '0.9rem' }}>
              <div style={{ color: '#ef4444' }}>日</div>
              <div>月</div>
              <div>火</div>
              <div>水</div>
              <div>木</div>
              <div>金</div>
              <div style={{ color: '#3b82f6' }}>土</div>
            </div>
            
            <div className="admin-calendar-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.25rem' }}>
          {days.map((day, i) => {
            const dateStr = formatDateString(year, month, day);
            const dayBookings = dateStr ? bookings.filter(b => b.date === dateStr) : [];
            const isBlocked = dateStr ? blockedDates.includes(dateStr) : false;
            const hasLightPlan = dateStr ? lightPlanSlots.some(s => s.date === dateStr) : false;
            
            return (
              <div 
                key={i} 
                onClick={() => { if(dateStr) setSelectedDate(dateStr); }}
                className={day ? "admin-calendar-day" : "admin-calendar-day-empty"} 
                style={{ 
                  minHeight: '120px', 
                  border: (selectedDate === dateStr) ? '3px solid var(--accent-alt)' : (day ? '2px solid var(--border-color)' : 'none'), 
                  borderRadius: '8px', 
                  padding: '0.5rem',
                  backgroundColor: isBlocked ? '#fee2e2' : (day ? '#fff' : 'transparent'),
                  opacity: isBlocked ? 0.7 : 1,
                  boxShadow: (selectedDate === dateStr) ? '0 0 0 2px var(--accent-color)' : 'none',
                  cursor: 'pointer'
                }}
              >
                {day && (
                  <div className="admin-calendar-day-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div style={{ 
                      fontWeight: 'bold', fontSize: '1rem', flexShrink: 0,
                      color: (selectedDate === dateStr) ? '#fff' : ((i % 7 === 0) ? '#ef4444' : (i % 7 === 6) ? '#3b82f6' : 'inherit'),
                      backgroundColor: (selectedDate === dateStr) ? 'var(--accent-alt)' : 'transparent',
                      width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%'
                    }}>
                      {day}
                    </div>
                    <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center', flexShrink: 0 }}>
                      {hasLightPlan && !isBlocked && (
                        <div style={{ color: '#10b981', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '20px', fontSize: '0.9rem', flexShrink: 0 }}>〇</div>
                      )}
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleBlockDate(dateStr); }}
                        style={{ whiteSpace: 'nowrap', flexShrink: 0, fontSize: '0.75rem', padding: '0.25rem 0.5rem', backgroundColor: isBlocked ? '#ef4444' : '#e5e7eb', color: isBlocked ? '#fff' : '#374151', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        {isBlocked ? '解除' : '休み'}
                      </button>
                    </div>
                  </div>
                )}
                
                {/* Desktop Bookings View */}
                <div className="admin-calendar-bookings-desktop" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {dayBookings.map(b => {
                    const status = getStatusColor(b.status);
                    return (
                      <div key={b.id} title={`${b.name}様 (${b.time})`} style={{ 
                        fontSize: '0.8rem', 
                        padding: '0.35rem', 
                        backgroundColor: status.bg, 
                        color: status.text, 
                        borderRadius: '4px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        fontWeight: 'bold',
                        border: `2px solid ${status.text}40`,
                        cursor: 'pointer'
                      }}>
                        {b.name}
                      </div>
                    )
                  })}
                </div>

                {/* Mobile Dots View */}
                {day && (
                  <div className="admin-calendar-bookings-mobile">
                    {isBlocked && <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ef4444' }}></div>}
                    {dayBookings.map(b => (
                      <div key={b.id} style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: getStatusColor(b.status).text }}></div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
            </div>
          </div>
          </div>
        </div>

        {/* Right: Detailed Settings for Selected Date */}
        <div style={{ flex: '0 1 350px', minWidth: '300px' }}>
          <div className="card" style={{ padding: '2rem', position: 'sticky', top: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0, color: 'var(--accent-alt)' }}>{selectedDate} の設定・予定</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {/* Studio Holiday Setting */}
            <div style={{ backgroundColor: '#fff', border: '2px solid var(--border-color)', borderRadius: '8px', padding: '1rem' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                スタジオ営業状態
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: blockedDates.includes(selectedDate) ? '#ef4444' : '#10b981', fontWeight: 'bold' }}>
                  {blockedDates.includes(selectedDate) ? '定休日（受付不可）' : '営業日（受付可能）'}
                </span>
                <button 
                  onClick={() => toggleBlockDate(selectedDate)}
                  style={{ 
                    padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer',
                    backgroundColor: blockedDates.includes(selectedDate) ? '#fee2e2' : '#e5e7eb', 
                    color: blockedDates.includes(selectedDate) ? '#ef4444' : '#374151'
                  }}
                >
                  {blockedDates.includes(selectedDate) ? '営業日に戻す' : 'この日を定休日にする'}
                </button>
              </div>
            </div>

            {/* Light Plan Slot Quick Setting */}
            <div style={{ backgroundColor: '#fff', border: '2px solid var(--border-color)', borderRadius: '8px', padding: '1rem' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={16} color="var(--accent-color)" /> しんしゃんの受注可否 (ライトプラン)
              </div>
              
              {lightPlanSlots.findIndex(s => s.date === selectedDate) >= 0 ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#dcfce3', padding: '0.75rem', borderRadius: '4px' }}>
                  <div>
                    <span style={{ color: '#166534', fontWeight: 'bold', marginRight: '1rem' }}>受付中 (〇)</span>
                    <span style={{ fontWeight: 'bold' }}>{lightPlanSlots.find(s => s.date === selectedDate).time}</span>
                  </div>
                  <button 
                    onClick={() => removeLightPlanSlot(lightPlanSlots.findIndex(s => s.date === selectedDate))}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    受付停止
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input type="time" className="form-control" value={newSlotTime} min="10:00" max="19:00" step="1800" onChange={(e) => setNewSlotTime(e.target.value)} style={{ width: '150px' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>開始 (3時間固定)</span>
                  <button onClick={handleQuickAddLightPlan} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                    この日を受付中にする
                  </button>
                </div>
              )}
            </div>
          </div>

          <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>この日に入っている予約</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {bookings.filter(b => b.date === selectedDate).length === 0 ? (
              <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-secondary)', backgroundColor: '#fff', borderRadius: '8px' }}>
                予約はありません
              </div>
            ) : (
              bookings.filter(b => b.date === selectedDate).map(b => {
                const status = getStatusColor(b.status);
                return (
                  <div key={b.id} className="card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', border: '2px solid var(--border-color)' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.25rem' }}>{b.name} 様</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{b.time} - {b.plan}</div>
                    </div>
                    <span style={{ backgroundColor: status.bg, color: status.text, padding: '0.35rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                      {status.label}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default StudioCalendarAdmin;
