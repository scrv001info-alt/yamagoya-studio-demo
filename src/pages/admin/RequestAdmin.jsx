import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { defaultBookings } from '../../data/defaultData';
import { List, X, Mail, Phone, Calendar, Clock, FileText, User } from 'lucide-react';

const RequestAdmin = () => {
  const [bookings, setBookings] = useLocalStorage('studio_bookings', defaultBookings);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const updateStatus = (id, newStatus) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return { bg: '#fef3c7', text: '#d97706', label: '未対応' };
      case 'confirmed': return { bg: '#dbeafe', text: '#2563eb', label: '確定' };
      case 'completed': return { bg: '#dcfce3', text: '#166534', label: '完了' };
      default: return { bg: '#f3f4f6', text: '#374151', label: '不明' };
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <List color="var(--accent-color)" /> 依頼管理
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            ホームページからの予約依頼一覧です。進行状況に合わせてステータスを変更してください。
          </p>
        </div>
      </div>
      
      <div className="card admin-table-wrapper" style={{ padding: 0, overflowX: 'auto', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <table className="pricing-table admin-responsive-table" style={{ margin: 0, border: 'none', boxShadow: 'none', width: '100%' }}>
          <thead>
            <tr>
              <th>日時</th>
              <th>お名前</th>
              <th>プラン / 内容</th>
              <th>ステータス</th>
              <th>ステータス変更</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => {
              const statusInfo = getStatusColor(booking.status);
              return (
                <tr key={booking.id}>
                  <td data-label="日時">
                    <div style={{ fontWeight: 'bold' }}>{booking.date}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{booking.time}</div>
                  </td>
                  <td data-label="お名前">
                    <button 
                      onClick={() => setSelectedBooking(booking)}
                      style={{ background: 'none', border: 'none', padding: 0, color: 'var(--accent-color)', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      {booking.name} 様
                    </button>
                  </td>
                  <td data-label="プラン / 内容">
                    <div style={{ textAlign: 'right' }}>{booking.plan}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'right' }}>{booking.type}</div>
                  </td>
                  <td data-label="ステータス">
                    <span style={{ backgroundColor: statusInfo.bg, color: statusInfo.text, padding: '0.35rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 'bold', display: 'inline-block' }}>
                      {statusInfo.label}
                    </span>
                  </td>
                  <td data-label="ステータス変更">
                    <select 
                      value={booking.status} 
                      onChange={(e) => updateStatus(booking.id, e.target.value)}
                      style={{ padding: '0.5rem', borderRadius: '4px', border: '2px solid var(--border-color)', fontWeight: 'bold', cursor: 'pointer', maxWidth: '140px', width: '100%' }}
                    >
                      <option value="pending">未対応</option>
                      <option value="confirmed">確定</option>
                      <option value="completed">完了</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {bookings.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          現在依頼はありません
        </div>
      )}

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem', position: 'relative' }}>
            <button 
              onClick={() => setSelectedBooking(null)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}
            >
              <X size={24} color="var(--text-secondary)" />
            </button>
            
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', marginTop: 0 }}>
              <User color="var(--accent-color)" /> 案件詳細
            </h2>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>お名前</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedBooking.name} 様</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={14} /> 予約日</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedBooking.date}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> 時間帯</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedBooking.time}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', backgroundColor: 'var(--surface-light)', padding: '1rem', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>依頼内容 / プラン</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{selectedBooking.type} - {selectedBooking.plan}</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Mail size={14} /> メールアドレス</span>
                  <span>{selectedBooking.email || '未設定'}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Phone size={14} /> 電話番号</span>
                  <span>{selectedBooking.phone || '未設定'}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><FileText size={14} /> メッセージ / 備考</span>
                <div style={{ backgroundColor: 'var(--surface-color)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', minHeight: '100px', whiteSpace: 'pre-wrap' }}>
                  {selectedBooking.message || '備考はありません。'}
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
              <button onClick={() => setSelectedBooking(null)} className="btn btn-outline" style={{ padding: '0.75rem 2.5rem' }}>
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestAdmin;
