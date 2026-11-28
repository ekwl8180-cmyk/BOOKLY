import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const steps = ['Услуга', 'Мастер', 'Время', 'Детали'];
export function FlowHeader({ step, title, subtitle }: { step: number; title: string; subtitle: string }) {
  const navigate = useNavigate();
  return <div className="flow-heading">
    <button className="back-button" aria-label="Назад" onClick={() => navigate(-1)}><ArrowLeft size={19} /></button>
    <div><span className="eyebrow">ШАГ {step} ИЗ 4 · {steps[step - 1]}</span><h1>{title}</h1><p>{subtitle}</p></div>
    <div className="step-progress">{steps.map((_, index) => <span key={index} className={index < step ? 'filled' : ''} />)}</div>
  </div>;
}
