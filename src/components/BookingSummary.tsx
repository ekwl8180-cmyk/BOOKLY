import { CalendarDays, Clock3, Scissors, UserRound } from 'lucide-react';
import type { Master, Service } from '../types';
import { dayLabel, money } from '../utils/format';

export function BookingSummary({ service, master, date, time }: { service?: Service; master?: Master; date?: string; time?: string }) {
  return <div className="summary-card">
    <div className="summary-row"><Scissors size={17} /><div><span>Услуга</span><strong>{service?.name ?? 'Не выбрана'}</strong></div>{service && <b>{money(service.price)}</b>}</div>
    <div className="summary-row"><UserRound size={17} /><div><span>Мастер</span><strong>{master?.name ?? 'Не выбран'}</strong></div></div>
    <div className="summary-row"><CalendarDays size={17} /><div><span>Дата и время</span><strong>{date ? `${dayLabel(date)}, ${time ?? ''}` : 'Не выбраны'}</strong></div></div>
    {service && <div className="summary-row"><Clock3 size={17} /><div><span>Длительность</span><strong>{service.duration} минут</strong></div></div>}
  </div>;
}
