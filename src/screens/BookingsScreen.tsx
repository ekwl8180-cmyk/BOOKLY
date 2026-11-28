import { useMemo } from 'react';
import { ArrowRight, CalendarDays, Clock3, Scissors, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';
import { SERVICES } from '../data/services';
import { MASTERS } from '../data/masters';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { dayLabel, isPastSlot, money } from '../utils/format';
import { useTelegram } from '../hooks/useTelegram';

export function BookingsScreen() {
  const navigate = useNavigate(); const { bookings, cancelBooking, updateDraft } = useBooklyStore(); const { haptic } = useTelegram();
  const { upcoming, history } = useMemo(() => {
    const active = bookings.filter((booking) => booking.status === 'confirmed');
    return {
      upcoming: active.filter((booking) => !isPastSlot(booking.date, booking.time)).sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)),
      history: bookings.filter((booking) => booking.status === 'cancelled' || isPastSlot(booking.date, booking.time)).sort((a, b) => `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`)),
    };
  }, [bookings]);
  const repeat = (serviceId: string, masterId: string) => { haptic(); updateDraft({ serviceId, masterId, date: undefined, time: undefined }); navigate('/booking/time'); };
  const renderBooking = (bookingId: string) => {
    const booking = bookings.find((item) => item.id === bookingId)!;
    const service = SERVICES.find((item) => item.id === booking.serviceId); const master = MASTERS.find((item) => item.id === booking.masterId);
    if (!service || !master) return null;
    const cancelled = booking.status === 'cancelled';
    return <article className={`history-card${cancelled ? ' booking-cancelled' : ''}`} key={booking.id}>
      <div className="history-date"><span>{new Intl.DateTimeFormat('ru-RU', { month: 'short' }).format(new Date(`${booking.date}T12:00:00`)).replace('.', '')}</span><strong>{booking.date.slice(-2)}</strong></div>
      <div className="history-main"><div className="history-title"><h3>{service.name}</h3><span className={`status-tag${cancelled ? ' status-muted' : ''}`}>{cancelled ? 'Отменена' : 'Подтверждена'}</span></div>
        <p><Clock3 size={13} /> {dayLabel(booking.date, { weekday: 'short', day: 'numeric', month: 'long' })} · {booking.time}</p>
        <p><UserRound size={13} /> Мастер {master.name} <span className="history-price">{money(booking.price)}</span></p>
        <div className="history-actions">{cancelled || isPastSlot(booking.date, booking.time) ? <Button variant="subtle" onClick={() => repeat(service.id, master.id)}><Scissors size={15} /> Записаться снова</Button> : <button className="cancel-link" onClick={() => { if (window.confirm('Отменить эту запись? Это действие освободит выбранное время.')) cancelBooking(booking.id); }}>Отменить запись</button>}</div>
      </div>
    </article>;
  };
  return <div className="screen bookings-screen">
    <div className="screen-heading"><span className="eyebrow">ВАШИ ВСТРЕЧИ С BOOKLY</span><h1>Мои записи<span>.</span></h1><p>Все планы на стиль — здесь.</p></div>
    <section className="content-section"><SectionTitle aside={<span className="count-badge">{upcoming.length}</span>}>Ближайшие</SectionTitle>
      {upcoming.length ? <div className="booking-stack">{upcoming.map((booking) => renderBooking(booking.id))}</div> : <div className="empty-card empty-bookings"><div className="empty-icon"><CalendarDays size={23} /></div><h3>Пока нет планов</h3><p>Здесь появятся ваши ближайшие записи.</p><Link to="/booking/service" className="text-link">Выбрать время <ArrowRight size={15} /></Link></div>}
    </section>
    {history.length > 0 && <section className="content-section"><SectionTitle>История</SectionTitle><div className="booking-stack">{history.map((booking) => renderBooking(booking.id))}</div></section>}
    <Button full variant="subtle" onClick={() => { haptic(); navigate('/booking/service'); }}>Новая запись <ArrowRight size={17} /></Button>
  </div>;
}
