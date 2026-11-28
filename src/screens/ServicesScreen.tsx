import { useNavigate } from 'react-router-dom';
import { FlowHeader } from '../components/FlowHeader';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES } from '../data/services';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { useTelegram } from '../hooks/useTelegram';
import type { Service } from '../types';

export function ServicesScreen() {
  const navigate = useNavigate(); const { draft, updateDraft } = useBooklyStore(); const { haptic } = useTelegram();
  const choose = (service: Service) => { haptic(); updateDraft({ serviceId: service.id, masterId: undefined, date: undefined, time: undefined }); navigate('/booking/master'); };
  return <div className="screen flow-screen"><FlowHeader step={1} title="Выберите услугу" subtitle="Начните с того, что хочется изменить." />
    <div className="service-list">{SERVICES.map((service) => <div key={service.id} className={draft.serviceId === service.id ? 'selected-card' : ''}><ServiceCard service={service} onSelect={choose} /></div>)}</div>
    <div className="info-strip">Финальную стоимость мастер подтвердит перед началом услуги.</div>
  </div>;
}
