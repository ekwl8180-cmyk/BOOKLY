import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Booking, BookingDraft, ClientSettings } from '../types';
import { SERVICES } from '../data/services';
import { MASTERS } from '../data/masters';
import { isPastSlot } from '../utils/format';

const BOOKINGS_KEY = 'bookly.bookings.v1';
const SETTINGS_KEY = 'bookly.settings.v1';
const DRAFT_KEY = 'bookly.draft.v1';
const defaultSettings: ClientSettings = { name: 'Алекс', phone: '', notifications: true };
const read = <T,>(key: string, fallback: T): T => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; }
};

type Store = {
  bookings: Booking[]; settings: ClientSettings; draft: BookingDraft; lastBookingId: string | null;
  setSettings: (settings: ClientSettings) => void; updateDraft: (patch: Partial<BookingDraft>) => void;
  resetDraft: () => void; createBooking: (clientName: string, phone: string) => Booking | null;
  cancelBooking: (id: string) => void; resetDemo: () => void;
};
const StoreContext = createContext<Store | null>(null);

export function BooklyStoreProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(() => read(BOOKINGS_KEY, []));
  const [settings, setSettingsState] = useState<ClientSettings>(() => read(SETTINGS_KEY, defaultSettings));
  const [draft, setDraft] = useState<BookingDraft>(() => read(DRAFT_KEY, {}));
  const [lastBookingId, setLastBookingId] = useState<string | null>(null);
  const persistBookings = (next: Booking[]) => { setBookings(next); localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next)); };
  const setSettings = (next: ClientSettings) => { setSettingsState(next); localStorage.setItem(SETTINGS_KEY, JSON.stringify(next)); };
  const updateDraft = (patch: Partial<BookingDraft>) => {
    setDraft((current) => { const next = { ...current, ...patch }; localStorage.setItem(DRAFT_KEY, JSON.stringify(next)); return next; });
  };
  const resetDraft = () => { setDraft({}); localStorage.removeItem(DRAFT_KEY); };
  const createBooking = (clientName: string, phone: string) => {
    const service = SERVICES.find((item) => item.id === draft.serviceId);
    const master = MASTERS.find((item) => item.id === draft.masterId);
    if (!service || !master || !draft.date || !draft.time || isPastSlot(draft.date, draft.time)) return null;
    const start = Number(draft.time.slice(0, 2)) * 60 + Number(draft.time.slice(3));
    const collision = bookings.some((booking) => {
      if (booking.status !== 'confirmed' || booking.masterId !== master.id || booking.date !== draft.date) return false;
      const bookedStart = Number(booking.time.slice(0, 2)) * 60 + Number(booking.time.slice(3));
      return start < bookedStart + booking.duration && bookedStart < start + service.duration;
    });
    if (collision) return null;
    const booking: Booking = {
      id: `BK-${Date.now().toString().slice(-6)}`, serviceId: service.id, masterId: master.id, date: draft.date, time: draft.time,
      price: service.price, duration: service.duration, clientName, phone, createdAt: new Date().toISOString(), status: 'confirmed',
    };
    persistBookings([...bookings, booking]);
    setLastBookingId(booking.id);
    setSettings({ ...settings, name: clientName, phone });
    resetDraft();
    return booking;
  };
  const cancelBooking = (id: string) => persistBookings(bookings.map((booking) => booking.id === id ? { ...booking, status: 'cancelled' } : booking));
  const resetDemo = () => { persistBookings([]); setSettings(defaultSettings); resetDraft(); setLastBookingId(null); };
  const value = useMemo(() => ({ bookings, settings, draft, lastBookingId, setSettings, updateDraft, resetDraft, createBooking, cancelBooking, resetDemo }), [bookings, settings, draft, lastBookingId]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useBooklyStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error('BooklyStoreProvider не подключён');
  return value;
}
