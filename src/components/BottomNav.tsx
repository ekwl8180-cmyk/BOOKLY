import { CalendarDays, Clock3, House, UserRound } from 'lucide-react';
import { NavLink } from 'react-router-dom';
const items = [
  { to: '/', label: 'Главная', icon: House },
  { to: '/booking/service', label: 'Запись', icon: CalendarDays },
  { to: '/bookings', label: 'Мои записи', icon: Clock3 },
  { to: '/profile', label: 'Профиль', icon: UserRound },
];
export function BottomNav() {
  return <nav className="bottom-nav" aria-label="Основная навигация">{items.map(({ to, label, icon: Icon }) =>
    <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
      <Icon size={21} strokeWidth={1.7} /><span>{label}</span>
    </NavLink>)}</nav>;
}
