import { useMemo, useState } from 'react';
import { ArrowLeft, CalendarDays, ChartNoAxesCombined, Clock3, Scissors, TrendingUp, UsersRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { SERVICES } from '../data/services';
import { MASTERS } from '../data/masters';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { dayLabel, money, toIsoDate } from '../utils/format';

export function OwnerScreen() {
  const navigate = useNavigate();
  const { bookings } = useBooklyStore(); const today = toIsoDate(new Date());
  const [selectedMaster, setSelectedMaster] = useState('all'); const [selectedDate, setSelectedDate] = useState(today);
  const confirmed = bookings.filter((booking) => booking.status === 'confirmed');
  const todaysBookings = confirmed.filter((booking) => booking.date === today);
  const popular = SERVICES.map((service) => ({ service, count: confirmed.filter((booking) => booking.serviceId === service.id).length }))
    .sort((a, b) => b.count - a.count)[0];
  const filtered = useMemo(() => confirmed.filter((booking) => booking.date === selectedDate && (selectedMaster === 'all' || booking.masterId === selectedMaster)).sort((a, b) => a.time.localeCompare(b.time)), [confirmed, selectedDate, selectedMaster]);
  const recent = [...confirmed].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);
  const estimate = todaysBookings.reduce((sum, booking) => sum + booking.price, 0);
  return <div className="screen owner-screen">
    <div className="owner-top"><Link to="/profile" className="back-button" aria-label="Назад в профиль"><ArrowLeft size={19} /></Link><div><span className="eyebrow">BOOKLY · УПРАВЛЕНИЕ</span><h1>Панель владельца</h1></div></div>
    <div className="demo-banner"><span className="demo-pulse" /><div><strong>Демонстрационный режим</strong><p>Интерфейс доступен для просмотра. Доступ владельца и рабочая синхронизация требуют защищённого сервера.</p></div></div>
    <div className="owner-stats"><article className="stat-card"><div className="stat-icon"><CalendarDays size={17} /></div><span>Записи сегодня</span><strong>{todaysBookings.length}</strong><small>подтверждённых встреч</small></article><article className="stat-card"><div className="stat-icon"><TrendingUp size={17} /></div><span>Ожидаемая выручка</span><strong>{money(estimate)}</strong><small>по расписанию на сегодня</small></article><article className="stat-card"><div className="stat-icon"><Scissors size={17} /></div><span>Популярная услуга</span><strong>{popular?.count ? popular.service.name : '—'}</strong><small>{popular?.count ? `${popular.count} записей в демо` : 'появится после записи'}</small></article></div>
    <section className="owner-section"><div className="owner-section-title"><div><span className="eyebrow">ВХОДЯЩИЕ</span><h2>Новые заявки</h2></div><span className="count-badge">{confirmed.length}</span></div>
      {recent.length ? <div className="owner-request-list">{recent.map((booking) => { const service = SERVICES.find((item) => item.id === booking.serviceId); const master = MASTERS.find((item) => item.id === booking.masterId); return <article className="owner-request" key={booking.id}><span className="request-signal" /><div><strong>{booking.clientName}</strong><p>{service?.name} · мастер {master?.name}</p><small>{dayLabel(booking.date, { day: 'numeric', month: 'long' })} · {booking.time}</small></div><b>{money(booking.price)}</b></article>; })}</div> : <div className="empty-card">Новых заявок пока нет. Добавьте демо-запись через клиентский экран.</div>}
    </section>
    <section className="owner-section"><div className="owner-section-title"><div><span className="eyebrow">ПО ЗАПИСЯМ</span><h2>Расписание дня</h2></div><UsersRound size={19} /></div>
      <div className="owner-filters"><label>Дата<input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} /></label><label>Мастер<select value={selectedMaster} onChange={(event) => setSelectedMaster(event.target.value)}><option value="all">Все мастера</option>{MASTERS.map((master) => <option key={master.id} value={master.id}>{master.name}</option>)}</select></label></div>
      {filtered.length ? <div className="schedule-list">{filtered.map((booking) => { const service = SERVICES.find((item) => item.id === booking.serviceId); const master = MASTERS.find((item) => item.id === booking.masterId); return <article className="schedule-row" key={booking.id}><time>{booking.time}</time><span className="schedule-line" /><div className="schedule-details"><strong>{booking.clientName}</strong><p>{service?.name} · {master?.name}</p><small>{booking.duration} мин · {money(booking.price)}</small></div><Clock3 size={15} /></article>; })}</div> : <div className="empty-card">На выбранную дату записей нет.</div>}
    </section>
    <div className="owner-bottom-note"><ChartNoAxesCombined size={17} /><span>Данные статистики рассчитаны локально на основе демо-записей.</span></div>
    <Button full variant="subtle" onClick={() => navigate('/')}>Вернуться в приложение</Button>
  </div>;
}
