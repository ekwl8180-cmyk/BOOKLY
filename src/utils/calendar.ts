import type { Booking, Master, Service } from '../types';

const escapeIcs = (value: string) => value.replace(/[\\;,]/g, (char) => `\\${char}`).replace(/\n/g, '\\n');
const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
export function downloadCalendarInvite(booking: Booking, service: Service, master: Master) {
  const start = new Date(`${booking.date}T${booking.time}:00`);
  const end = new Date(start.getTime() + booking.duration * 60000);
  const content = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BOOKLY//RU', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:${booking.id}@bookly.local`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${escapeIcs(`${service.name} · BOOKLY`)}`, `DESCRIPTION:${escapeIcs(`Мастер: ${master.name}. ${booking.price} ₽`)}`,
    'LOCATION:Москва, ул. Большая Никитская, 22', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url; link.download = `bookly-${booking.date}-${booking.time.replace(':', '')}.ics`; link.click();
  URL.revokeObjectURL(url);
}
