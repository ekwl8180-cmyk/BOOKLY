import { useState, type FormEvent } from 'react';
import { AlertTriangle, BadgeCheck, ShieldCheck } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { BookingSummary } from '../components/BookingSummary';
import { Button } from '../components/Button';
import { FlowHeader } from '../components/FlowHeader';
import { MASTERS } from '../data/masters';
import { SERVICES } from '../data/services';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { useTelegram } from '../hooks/useTelegram';

export function ConfirmScreen() {
  const navigate = useNavigate(); const { draft, settings, createBooking } = useBooklyStore(); const { haptic } = useTelegram();
  const [name, setName] = useState(settings.name); const [phone, setPhone] = useState(settings.phone); const [consent, setConsent] = useState(false); const [error, setError] = useState('');
  const service = SERVICES.find((item) => item.id === draft.serviceId); const master = MASTERS.find((item) => item.id === draft.masterId);
  if (!service || !master || !draft.date || !draft.time) return <Navigate to="/booking/service" replace />;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError('');
    const booking = createBooking(name.trim(), phone.trim());
    if (!booking) { setError('Это время уже заняли. Вернитесь к расписанию и выберите другой интервал.'); return; }
    haptic(); navigate(`/success/${booking.id}`);
  };
  return <div className="screen flow-screen"><FlowHeader step={4} title="Почти готово" subtitle="Оставьте контакты, чтобы мы могли подтвердить детали." />
    <BookingSummary service={service} master={master} date={draft.date} time={draft.time} />
    <form className="confirm-form" onSubmit={submit}>
      <label className="field-label">Как к вам обращаться<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ваше имя" required minLength={2} autoComplete="name" /></label>
      <label className="field-label">Номер телефона<input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+7 (___) ___-__-__" required type="tel" inputMode="tel" pattern="[+0-9()\\s-]{7,}" autoComplete="tel" /></label>
      <label className="consent-check"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required /><span><ShieldCheck size={17} /> Я согласен на обработку персональных данных для оформления записи.</span></label>
      {error && <div className="form-error"><AlertTriangle size={17} />{error}</div>}
      <div className="privacy-note"><BadgeCheck size={17} /><span>Данные останутся на этом устройстве в рамках демонстрационного режима.</span></div>
      <Button full type="submit" disabled={!consent}>Подтвердить запись · {service.price.toLocaleString('ru-RU')} ₽</Button>
    </form>
  </div>;
}
