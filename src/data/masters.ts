import type { Master } from '../types';
import artemAvatar from '../assets/masters/artem.jpg';
import markAvatar from '../assets/masters/mark.jpg';
import danilAvatar from '../assets/masters/danil.jpg';
import ilyaAvatar from '../assets/masters/ilya.jpg';

export const MASTERS: Master[] = [
  { id: 'artem', name: 'Артём', role: 'Архитектор классики', experience: 9, rating: 4.9, reviews: 420, style: 'Чистые формы и внимание к деталям', availability: 'Сегодня · 18:30', initials: 'А', color: 'copper', avatar: artemAvatar },
  { id: 'mark', name: 'Марк', role: 'Мастер текстуры', experience: 7, rating: 4.8, reviews: 312, style: 'Современные формы и мягкие переходы', availability: 'Сегодня · 17:00', initials: 'М', color: 'olive', avatar: markAvatar },
  { id: 'danil', name: 'Данил', role: 'Барбер-стилист', experience: 5, rating: 4.9, reviews: 186, style: 'Свободный стиль и точная геометрия', availability: 'Завтра · 12:00', initials: 'Д', color: 'blue', avatar: danilAvatar },
  { id: 'ilya', name: 'Илья', role: 'Специалист по бороде', experience: 11, rating: 5.0, reviews: 508, style: 'Бережный уход и традиционный подход', availability: 'Сегодня · 16:30', initials: 'И', color: 'wine', avatar: ilyaAvatar },
];
