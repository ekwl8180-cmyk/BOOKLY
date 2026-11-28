import { useMemo, useState } from 'react';
import { ChevronRight, Clock3 } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { FlowHeader } from '../components/FlowHeader';
import { Button } from '../components/Button';
import { BookingSummary } from '../components/BookingSummary';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { MASTERS } from '../data/masters';
import { SERVICES } from '../data/services';
import { isPastSlot, toIsoDate } from '../utils/format';
import { useTelegram } from '../hooks/useTelegram';

const DAYS = Array.from({ length: 14 }, (_, index) => { const date = new Date(); date.setHours(12, 0, 0, 0); date.setDate(date.getDate() + index); return date; });
const SLOTS = Array.from({ length: 20 }, (_, index) => { const minutes = 10 * 60 + index * 30; return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`; });
const monthNames = [...new Set(DAYS.map((date) => new Intl.DateTimeFormat('ru-RU', { month: 'long' }).format(date)))].map((month) => month.toLocaleUpperCase('ru-RU'));
export function TimeScreen() {
  const navigate = useNavigate(); const { bookings, draft, updateDraft } = useBooklyStore(); const { haptic } = useTelegram();
  const service = SERVICES.find((item) => item.id === draft.serviceId); const master = MASTERS.find((item) => item.id === draft.masterId);
  const [selectedDate, setSelectedDate] = useState(draft.date ?? toIsoDate(DAYS[0]));
  const [selectedTime, setSelectedTime] = useState(draft.time ?? '');
  if (!service || !master) return <Navigate to={service ? '/booking/master' : '/booking/service'} replace />;
  const slots = useMemo(() => SLOTS.map((time) => {
    const start = Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
    const occupied = bookings.some((booking) => {
      if (booking.status !== 'confirmed' || booking.masterId !== master.id || booking.date !== selectedDate) return false;
      const existingStart = Number(booking.time.slice(0, 2)) * 60 + Number(booking.time.slice(3));
      return start < existingStart + booking.duration && existingStart < start + service.duration;
    });
    return { time, disabled: occupied || isPastSlot(selectedDate, time) || start + service.duration > 20 * 60 };
  }), [bookings, master.id, selectedDate, service.duration]);
  const chooseDate = (date: string) => { haptic(); setSelectedDate(date); setSelectedTime(''); updateDraft({ date, time: undefined }); };
  const continueBooking = () => { if (!selectedTime) return; haptic(); updateDraft({ date: selectedDate, time: selectedTime }); navigate('/booking/confirm'); };
  return <div className="screen flow-screen"><FlowHeader step={3} title="Выберите время" subtitle="Свободные окошки ближайших двух недель." />
    <div className="date-block"><div className="calendar-heading"><div><span className="eyebrow">{monthNames.join(' · ')}</span><h2>Удобный день</h2></div></div>
      <div className="date-strip">{DAYS.map((day, index) => { const iso = toIsoDate(day); return <button key={iso} className={`date-pill${selectedDate === iso ? ' active' : ''}`} onClick={() => chooseDate(iso)}><span>{index === 0 ? 'СЕГОДНЯ' : index === 1 ? 'ЗАВТРА' : new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(day)}</span><strong>{day.getDate()}</strong><small>{new Intl.DateTimeFormat('ru-RU', { month: 'short' }).format(day).replace('.', '')}</small></button>; })}</div>
    </div>
    <div className="time-block"><div className="subsection-title"><div><Clock3 size={17} /><h2>Доступное время</h2></div><span>МСК</span></div>
      {slots.every((slot) => slot.disabled) ? <div className="empty-card">На эту дату мест не осталось. Выберите другой день.</div> : <div className="time-grid">{slots.map(({ time, disabled }) => <button key={time} disabled={disabled} className={`time-pill${selectedTime === time ? ' active' : ''}${disabled ? ' unavailable' : ''}`} onClick={() => { haptic(); setSelectedTime(time); }}>{time}</button>)}</div>}
      <div className="availability-note"><span className="availability-dot" /> Свободно <span className="unavailable-sample" /> Уже занято</div>
    </div>
    <BookingSummary service={service} master={master} date={selectedDate} time={selectedTime || 'Выберите время'} />
    <Button full disabled={!selectedTime} onClick={continueBooking}>Продолжить <ChevronRight size={18} /></Button>
  </div>;
}
