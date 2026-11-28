import type { Service } from '../types';

export const SERVICES: Service[] = [
  { id: 'cut', name: 'Мужская стрижка', price: 1800, duration: 45, description: 'Форма, текстура и укладка с учётом вашего стиля.', tag: 'Бестселлер', icon: 'scissors' },
  { id: 'combo', name: 'Стрижка + борода', price: 2700, duration: 75, description: 'Полный образ: стрижка, контур и уход за бородой.', tag: 'Комплекс', icon: 'sparkles' },
  { id: 'beard', name: 'Оформление бороды', price: 1200, duration: 30, description: 'Чёткий контур, горячее полотенце и масло.', tag: 'Уход', icon: 'flame' },
  { id: 'grey', name: 'Камуфляж седины', price: 1900, duration: 40, description: 'Естественный оттенок без резкого эффекта окрашивания.', tag: 'Натурально', icon: 'droplets' },
  { id: 'kids', name: 'Детская стрижка', price: 1300, duration: 40, description: 'Комфортная стрижка для юных гостей от 5 лет.', tag: 'Для юных', icon: 'smile' },
];
