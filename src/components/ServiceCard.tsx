import { ArrowUpRight, Clock3, Scissors, Sparkles, Flame, Droplets, Smile } from 'lucide-react';
import type { Service } from '../types';
import { money } from '../utils/format';
import { Button } from './Button';

const iconMap = { scissors: Scissors, sparkles: Sparkles, flame: Flame, droplets: Droplets, smile: Smile };
export function ServiceCard({ service, onSelect, compact = false }: { service: Service; onSelect: (service: Service) => void; compact?: boolean }) {
  const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Scissors;
  return (
    <article className={`service-card${compact ? ' service-card-compact' : ''}`}>
      <div className="service-card-top"><span className="service-icon"><Icon size={19} /></span><span className="eyebrow">{service.tag}</span></div>
      <h3>{service.name}</h3>
      {!compact && <p>{service.description}</p>}
      <div className="service-meta"><span><Clock3 size={14} />{service.duration} мин</span><strong>{money(service.price)}</strong></div>
      <Button variant="subtle" full onClick={() => onSelect(service)} aria-label={`Выбрать услугу «${service.name}»`}>
        Выбрать <ArrowUpRight size={16} />
      </Button>
    </article>
  );
}
