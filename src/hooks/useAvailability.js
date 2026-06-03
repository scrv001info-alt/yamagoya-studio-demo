import { useLocalStorage } from './useLocalStorage';
import { defaultBookings } from '../data/defaultData';

export const useAvailability = () => {
  const [bookings] = useLocalStorage('studio_bookings', defaultBookings);
  const [blockedDates, setBlockedDates] = useLocalStorage('studio_blocked_dates', []);

  // 日付文字列（YYYY-MM-DD）を受け取り、状況を判定する
  const getAvailability = (dateStr) => {
    // 1. 管理者によってブロックされている日
    if (blockedDates.includes(dateStr)) {
      return 'cross'; // ×
    }

    // 2. 予約データに基づく判定
    const dayBookings = bookings.filter(b => b.date === dateStr);
    
    // 予約がない場合は 〇
    if (dayBookings.length === 0) {
      return 'circle';
    }

    // 「ロックアウト」の予約がある場合は ×
    const hasLockout = dayBookings.some(b => b.plan && b.plan.includes('ロックアウト'));
    if (hasLockout) {
      return 'cross';
    }

    // 長時間予約（6時間以上）や、2件以上の予約がある場合は △
    const hasLongBooking = dayBookings.some(b => b.plan && (b.plan.includes('6時間') || b.plan.includes('8時間')));
    if (dayBookings.length >= 2 || hasLongBooking) {
      return 'triangle';
    }

    // 短時間の予約1件などの場合は 〇
    return 'circle';
  };

  // ブロック状態を切り替える
  const toggleBlockDate = (dateStr) => {
    if (blockedDates.includes(dateStr)) {
      setBlockedDates(blockedDates.filter(d => d !== dateStr));
    } else {
      setBlockedDates([...blockedDates, dateStr]);
    }
  };

  return {
    getAvailability,
    toggleBlockDate,
    blockedDates
  };
};
