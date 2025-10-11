export type PaymentMethod = 'card' | 'cash';

export interface User {
  id: string;
  email: string;
  fullName: string;
  passwordHash: string; // mock only
  role?: 'user' | 'admin';
}

export interface Tour {
  id: string;
  title: string;
  destination: string;
  description: string;
  departureInfo: string; // e.g., Sunday 5-6 AM or Saturday 23:00
  dateISO: string; // for prototype, single date per tour
  pricePerPersonCents: number;
  imageUrl?: string;
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  priceCents: number;
}

export interface BookingMealItem {
  mealId: string;
  quantity: number;
}

export interface Booking {
  id: string;
  userId: string;
  tourId: string;
  peopleCount: number;
  meals: BookingMealItem[];
  paymentMethod: PaymentMethod;
  totalCents: number;
  depositCents?: number; // for cash
  createdAtISO: string;
}


