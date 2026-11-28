import { ArrowRight, CalendarPlus, Check, CircleCheck, MessageCircle, Sparkles } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { SERVICES } from '../data/services';
import { MASTERS } from '../data/masters';
import { dayLabel, money } from '../utils/format';
import { downloadCalendarInvite } from '../utils/calendar';
import { BUSINESS_CONFIG } from '../config/business';

export function SuccessScreen() {
  const { id } = useParams(); const { bookings } = useBooklyStore();
  const booking = bookings.find((item) => item.id === id);
  if (!booking) return <Navigate to="/bookings" replace />;
  const service = SERVICES.find((item) => item.id === booking.serviceId); const master = MASTERS.find((item) => item.id === booking.masterId);
  if (!service || !master) return <Navigate to="/bookings" replace />;
  const username = BUSINESS_CONFIG.ownerTelegramUsername.replace(/^@/, '');
  return <div className="screen success-screen">
    <div className="success-glow"><div className="success-icon"><Check size={36} /></div><Sparkles className="success-sparkle sparkle-a" size={18} /><Sparkles className="success-sparkle sparkle-b" size={13} /></div>
    <span className="eyebrow success-eyebrow">ВСЁ ГОТОВО · BOOKLY</span>
    <h1>Вы записаны<span>.</span></h1>
    <p className="success-lead">Спасибо, {booking.clientName}. Будем рады видеть вас.</p>
    <div className="booking-id"><span>НОМЕР ЗАПИСИ</span><strong>{booking.id}</strong></div>
    <div className="success-details"><div><span>Услуга</span><strong>{service.name}</strong></div><div><span>Мастер</span><strong>{master.name}</strong></div><div><span>Дата и время</span><strong>{dayLabel(booking.date)}, {booking.time}</strong></div><div><span>Стоимость</span><strong>{money(booking.price)}</strong></div></div>
    <div className="saved-notice"><CircleCheck size={18} /><span>Заявка сохранена. В рабочей версии владелец получит сообщение в Telegram</span></div>
    <Button full variant="subtle" onClick={() => downloadCalendarInvite(booking, service, master)}><CalendarPlus size={18} /> Добавить в календарь</Button>
    <Link className="button button-gold button-full success-primary" to="/bookings">Мои записи <ArrowRight size={17} /></Link>
    <a className="contact-link" href={`https://t.me/${username}`} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Связаться с салоном</a>
  </div>;
}
