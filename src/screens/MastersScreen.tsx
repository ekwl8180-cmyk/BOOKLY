import { Navigate, useNavigate } from 'react-router-dom';
import { FlowHeader } from '../components/FlowHeader';
import { MasterCard } from '../components/MasterCard';
import { SERVICES } from '../data/services';
import { MASTERS } from '../data/masters';
import { useBooklyStore } from '../hooks/useBooklyStore';
import { useTelegram } from '../hooks/useTelegram';

export function MastersScreen() {
  const navigate = useNavigate(); const { draft, updateDraft } = useBooklyStore(); const { haptic } = useTelegram();
  if (!draft.serviceId) return <Navigate to="/booking/service" replace />;
  const service = SERVICES.find((item) => item.id === draft.serviceId);
  const choose = (masterId: string) => { haptic(); updateDraft({ masterId, date: undefined, time: undefined }); navigate('/booking/time'); };
  return <div className="screen flow-screen"><FlowHeader step={2} title="Найдите своего мастера" subtitle={`Для услуги «${service?.name}»`} />
    <div className="master-list">{MASTERS.map((master) => <MasterCard key={master.id} master={master} selected={draft.masterId === master.id} onSelect={() => choose(master.id)} />)}</div>
    <div className="info-strip">Каждый мастер работает в единой команде и разделяет наш подход к качеству.</div>
  </div>;
}
