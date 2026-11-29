import { Check, Star } from 'lucide-react';
import type { Master } from '../types';
import { Button } from './Button';

export function MasterPortrait({ master, large = false }: { master: Master; large?: boolean }) {
  return <div className={`master-portrait portrait-${master.color}${large ? ' portrait-large' : ''}`} aria-label={`Иллюстрация мастера ${master.name}`}>
    <img
      className="portrait-photo"
      src={master.avatar}
      alt=""
      loading="lazy"
      decoding="async"
      onError={(event) => {
        event.currentTarget.hidden = true;
        const fallback = event.currentTarget.nextElementSibling;
        if (fallback instanceof HTMLElement) fallback.hidden = false;
      }}
    />
    <span className="portrait-initial" hidden>{master.initials}</span>
  </div>;
}

export function MasterCard({ master, selected, onSelect, featured = false }: { master: Master; selected?: boolean; onSelect: (master: Master) => void; featured?: boolean }) {
  return (
    <article className={`master-card${selected ? ' is-selected' : ''}${featured ? ' master-featured' : ''}`}>
      <MasterPortrait master={master} large={featured} />
      <div className="master-info">
        <div className="master-name-row"><h3>{master.name}</h3>{selected && <span className="selected-mark"><Check size={14} /></span>}</div>
        <p>{master.role}</p>
        <div className="master-rating"><Star size={14} fill="currentColor" /><b>{master.rating.toFixed(1)}</b><span>({master.reviews} отзывов)</span></div>
        <div className="master-extra"><span>{master.experience} лет опыта</span><span>{master.availability}</span></div>
        <p className="master-style">{master.style}</p>
        <Button variant={selected ? 'gold' : 'subtle'} full onClick={() => onSelect(master)}>{selected ? 'Выбран' : 'Выбрать мастера'}</Button>
      </div>
    </article>
  );
}
