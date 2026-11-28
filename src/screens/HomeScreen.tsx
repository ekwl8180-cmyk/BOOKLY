import { ArrowRight, CalendarDays, Clock3, MapPin, Phone, Settings2, Sparkles, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/services';
import { MASTERS } from '../data/masters';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { useTelegram } from '../hooks/useTelegram';
import { dayLabel, isPastSlot } from '../utils/format';
import { SectionTitle } from '../components/SectionTitle';
import { ServiceCard } from '../components/ServiceCard';
import { MasterPortrait } from '../components/MasterCard';
import { Button } from '../components/Button';
import { Master } from '../types';

function BarberChair() {
  return <svg className="chair-illustration" viewBox="0 0 300 310" role="img" aria-label="Иллюстрация кресла барбера">
    <defs><linearGradient id="chairGold" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#5a4734" /><stop offset=".55" stopColor="#211d19" /><stop offset="1" stopColor="#090908" /></linearGradient><linearGradient id="chairLeather" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#55483b" /><stop offset=".45" stopColor="#191715" /><stop offset="1" stopColor="#090909" /></linearGradient></defs>
    <path d="M76 43 Q75 25 95 25 H194 Q212 25 213 44 L204 116 Q201 132 184 132 H105 Q88 132 85 116Z" fill="url(#chairLeather)" stroke="#826745" strokeWidth="3" />
    <path d="M97 48 H190 M94 66 H195 M92 85 H198 M90 103 H201" stroke="#88745c" strokeOpacity=".35" strokeWidth="2" />
    <path d="M109 132 Q102 147 100 168 L195 168 Q193 147 182 132Z" fill="url(#chairLeather)" stroke="#806747" strokeWidth="3" />
    <path d="M92 164 Q68 164 60 180 L46 225 Q40 243 60 250 L207 250 Q230 246 226 226 L210 180 Q205 164 184 164Z" fill="url(#chairGold)" stroke="#9c8057" strokeWidth="3" />
    <path d="M70 180 L56 221 M202 180 L217 221 M93 175 L83 235 M184 175 L196 235" stroke="#b59769" strokeOpacity=".42" strokeWidth="3" />
    <path d="M95 251 L85 284 M190 251 L201 284 M75 287 H214" stroke="#b68c50" strokeWidth="6" strokeLinecap="round" />
    <path d="M45 164 H18 M228 164 H257 M18 154 V179 M257 154 V179" stroke="#967b55" strokeWidth="6" strokeLinecap="round" />
    <circle cx="48" cy="226" r="8" fill="#b79560" /><circle cx="223" cy="226" r="8" fill="#b79560" />
  </svg>;
}

export function HomeScreen() {
  const navigate = useNavigate();
  const { settings, bookings, updateDraft } = useBooklyStore();
  const { user, haptic } = useTelegram();
  const displayName = settings.name === 'Алекс' && user?.first_name ? user.first_name : settings.name;
  const nextBooking = bookings.filter((item) => item.status === 'confirmed' && !isPastSlot(item.date, item.time)).sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))[0];
  const nextService = SERVICES.find((item) => item.id === nextBooking?.serviceId);
  const nextMaster = MASTERS.find((item) => item.id === nextBooking?.masterId);
  const selectService = (serviceId: string) => { haptic(); updateDraft({ serviceId }); navigate('/booking/master'); };
  const featured = MASTERS.slice(0, 2);
  return <div className="screen home-screen">
    <div className="home-topline"><span>Добрый день, {displayName}</span><Link to="/profile" aria-label="Настройки профиля" className="icon-button"><Settings2 size={19} /></Link></div>
    <section className="hero-section">
      <div className="hero-copy"><span className="eyebrow"><span className="live-dot" /> МЕСТО ДЛЯ ВАШЕГО СТИЛЯ</span><h1>Время<br />для себя<span>.</span></h1><p>Искусство точной формы<br />и хорошего настроения.</p></div>
      <div className="hero-art"><div className="hero-slats" /><div className="hero-lamp"><span /></div><BarberChair /><span className="hero-stamp">EST.<br />2016</span></div>
    </section>
    {nextBooking && nextService && nextMaster ? (
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="next-booking-card">
        <div className="booking-badge"><CalendarDays size={21} /><span>ВАША ЗАПИСЬ</span></div>
        <div className="booking-main"><span>{dayLabel(nextBooking.date, { day: 'numeric', month: 'long' })} · {nextBooking.time}</span><strong>{nextMaster.name} <i>·</i> {nextService.name}</strong></div>
        <Link to="/bookings" className="circle-arrow" aria-label="Подробнее о записи"><ArrowRight size={18} /></Link>
      </motion.section>
    ) : (
      <section className="next-booking-card empty-next">
        <div className="booking-badge"><Sparkles size={20} /><span>ВАШЕ СЛЕДУЮЩЕЕ ПОСЕЩЕНИЕ</span></div>
        <div className="booking-main"><strong>Самое время обновиться</strong><span>Подберём удобное время за пару минут</span></div>
        <Link to="/booking/service" className="card-link" onClick={haptic}>Выбрать время <ArrowRight size={16} /></Link>
      </section>
    )}
    <section className="content-section">
      <SectionTitle aside={<Link className="text-link" to="/booking/service">Все услуги <ArrowRight size={15} /></Link>}>Популярные услуги</SectionTitle>
      <div className="service-grid">{SERVICES.slice(0, 3).map((service) => <ServiceCard key={service.id} service={service} compact onSelect={(item) => selectService(item.id)} />)}</div>
    </section>
    <section className="content-section">
      <SectionTitle aside={<Link className="text-link" to="/booking/master">Все мастера <ArrowRight size={15} /></Link>}>Мастера дня</SectionTitle>
      <div className="featured-masters">{featured.map((master: Master) => <button className="featured-master" key={master.id} onClick={() => { haptic(); updateDraft({ masterId: master.id }); navigate('/booking/time'); }}>
        <MasterPortrait master={master} /><div className="featured-detail"><strong>{master.name}</strong><span>{master.role}</span><small><Star size={12} fill="currentColor" /> {master.rating} <em>· {master.experience} лет опыта</em></small></div><ArrowRight className="featured-arrow" size={17} />
      </button>)}</div>
    </section>
    <section className="salon-card"><div><span className="eyebrow">ЖДЁМ В ГОСТИ</span><h2>Место, где<br />ценят детали.</h2><p><MapPin size={15} /> Москва, Большая Никитская, 22</p><p><Clock3 size={15} /> Каждый день · 10:00–21:00</p><p><Phone size={15} /> +7 (495) 120-44-20</p></div><div className="salon-monogram">B<span>.</span></div></section>
    <Button full onClick={() => { haptic(); navigate('/booking/service'); }} className="home-cta"><CalendarDays size={19} /> Записаться</Button>
    <div className="small-note">Без звонков и ожидания на линии</div>
  </div>;
}
