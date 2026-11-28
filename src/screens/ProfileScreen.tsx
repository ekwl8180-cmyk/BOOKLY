import { useState } from 'react';
import { Bell, ChevronRight, CircleHelp, LogOut, MessageCircle, Shield, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { BUSINESS_CONFIG } from '../config/business';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { useTelegram } from '../hooks/useTelegram';

export function ProfileScreen() {
  const { settings, setSettings, resetDemo } = useBooklyStore(); const { user } = useTelegram();
  const initialName = user?.first_name ? `${user.first_name}${user.last_name ? ` ${user.last_name}` : ''}` : settings.name;
  const [name, setName] = useState(settings.name === 'Алекс' && user?.first_name ? initialName : settings.name);
  const [phone, setPhone] = useState(settings.phone);
  const [saved, setSaved] = useState(false);
  const username = BUSINESS_CONFIG.ownerTelegramUsername.replace(/^@/, '');
  const save = () => { setSettings({ ...settings, name: name.trim() || initialName, phone: phone.trim() }); setSaved(true); window.setTimeout(() => setSaved(false), 2200); };
  return <div className="screen profile-screen">
    <div className="screen-heading"><span className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</span><h1>Профиль<span>.</span></h1><p>Немного о вас и ваших предпочтениях.</p></div>
    <div className="profile-hero"><div className="profile-avatar">{user?.photo_url ? <img src={user.photo_url} alt="Фото профиля" /> : <span>{(name || 'А').slice(0, 1).toUpperCase()}</span>}</div><div><span className="eyebrow">КЛИЕНТ BOOKLY</span><h2>{name || initialName}</h2><p>{user?.username ? `@${user.username}` : 'Рады видеть вас снова'}</p></div></div>
    <div className="profile-fields"><label className="field-label">Имя<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ваше имя" /></label><label className="field-label">Номер телефона<input type="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+7 (___) ___-__-__" /></label><Button full onClick={save}>{saved ? 'Сохранено ✓' : 'Сохранить данные'}</Button></div>
    <div className="settings-list">
      <label className="setting-row"><span className="setting-icon"><Bell size={18} /></span><span className="setting-copy"><strong>Напоминания о визите</strong><small>Локальная настройка демо-профиля</small></span><input className="toggle" type="checkbox" checked={settings.notifications} onChange={(event) => setSettings({ ...settings, notifications: event.target.checked })} /></label>
      <div className="setting-divider" />
      <Link className="setting-row" to="/owner"><span className="setting-icon"><Shield size={18} /></span><span className="setting-copy"><strong>Кабинет владельца</strong><small>Демонстрационный интерфейс</small></span><ChevronRight size={17} /></Link>
      <a className="setting-row" href={`https://t.me/${username}`} target="_blank" rel="noreferrer"><span className="setting-icon"><MessageCircle size={18} /></span><span className="setting-copy"><strong>Связаться с салоном</strong><small>Чат BOOKLY в Telegram</small></span><ChevronRight size={17} /></a>
      <div className="setting-divider" />
      <button className="setting-row reset-row" onClick={() => { if (window.confirm('Сбросить все демо-записи, профиль и настройки на этом устройстве?')) resetDemo(); }}><span className="setting-icon"><LogOut size={18} /></span><span className="setting-copy"><strong>Сбросить демо-данные</strong><small>Действие очистит локальные записи</small></span><ChevronRight size={17} /></button>
    </div>
    <div className="profile-footnote"><UserRound size={15} /><span>Профиль хранится только на этом устройстве.</span><CircleHelp size={15} /></div>
  </div>;
}
