export const money = (value: number) => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
export const dayLabel = (iso: string, options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) =>
  new Intl.DateTimeFormat('ru-RU', options).format(new Date(`${iso}T12:00:00`));
export const toIsoDate = (date: Date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};
export const bookingDateTime = (date: string, time: string) => new Date(`${date}T${time}:00`);
export const isPastSlot = (date: string, time: string) => bookingDateTime(date, time).getTime() <= Date.now();
