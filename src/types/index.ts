export type Service = { id: string; name: string; price: number; duration: number; description: string; tag: string; icon: string };
export type Master = { id: string; name: string; role: string; experience: number; rating: number; reviews: number; style: string; availability: string; initials: string; color: string; avatar: string };
export type Booking = {
  id: string; serviceId: string; masterId: string; date: string; time: string; price: number; duration: number;
  clientName: string; phone: string; createdAt: string; status: 'confirmed' | 'cancelled';
};
export type ClientSettings = { name: string; phone: string; notifications: boolean };
export type BookingDraft = { serviceId?: string; masterId?: string; date?: string; time?: string };
