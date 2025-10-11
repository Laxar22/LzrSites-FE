import { Injectable } from '@angular/core';
import { Booking, Meal, Tour, User } from '../models';

@Injectable({ providedIn: 'root' })
export class MockStorageService {
  private readonly storageKey = 'lzrsites.mock.db.v1';

  private get db(): {
    users: User[];
    tours: Tour[];
    meals: Meal[];
    bookings: Booking[];
    currentUserId?: string;
  } {
    const json = localStorage.getItem(this.storageKey);
    if (!json) {
      const seed = this.seed();
      localStorage.setItem(this.storageKey, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(json);
  }

  private set db(value: any) {
    localStorage.setItem(this.storageKey, JSON.stringify(value));
  }

  private seed() {
    const tours: Tour[] = [
      {
        id: crypto.randomUUID(),
        title: 'Spiaggia di Varigotti',
        destination: 'Liguria',
        description: 'Mare cristallino e scogliere, partenza domenica mattina presto.',
        departureInfo: 'Domenica 05:30',
        dateISO: this.nextSundayISO(),
        pricePerPersonCents: 2500,
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'
      },
      {
        id: crypto.randomUUID(),
        title: 'Marina di Pisa',
        destination: 'Toscana',
        description: 'Spiaggia ampia, partenza sabato notte.',
        departureInfo: 'Sabato 23:00',
        dateISO: this.nextSaturdayISO(),
        pricePerPersonCents: 3500,
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'
      }
    ];

    const meals: Meal[] = [
      { id: crypto.randomUUID(), name: 'Lomo Saltado', description: 'Manzo saltato con verdure', priceCents: 1200 },
      { id: crypto.randomUUID(), name: 'Pollo a la Brasa', description: 'Pollo alla brace con contorni', priceCents: 1000 },
      { id: crypto.randomUUID(), name: 'Ceviche', description: 'Pesce marinato al limone', priceCents: 1400 }
    ];

    return { users: [], tours, meals, bookings: [], currentUserId: undefined };
  }

  private nextSundayISO(): string {
    const now = new Date();
    const day = now.getDay();
    const diff = (7 - day) % 7; // days until Sunday
    const next = new Date(now);
    next.setDate(now.getDate() + (diff === 0 ? 7 : diff));
    next.setHours(5, 30, 0, 0);
    return next.toISOString();
  }

  private nextSaturdayISO(): string {
    const now = new Date();
    const day = now.getDay();
    const diff = (6 - day + 7) % 7; // days until Saturday
    const next = new Date(now);
    next.setDate(now.getDate() + (diff === 0 ? 7 : diff));
    next.setHours(23, 0, 0, 0);
    return next.toISOString();
  }

  getAllTours(): Tour[] { return this.db.tours; }
  getAllMeals(): Meal[] { return this.db.meals; }
  getTour(id: string): Tour | undefined { return this.db.tours.find(t => t.id === id); }

  upsertTour(tour: Partial<Tour> & { id?: string }): Tour {
    const db = this.db;
    const id = tour.id ?? crypto.randomUUID();
    const existingIndex = db.tours.findIndex(t => t.id === id);
    const full: Tour = {
      id,
      title: tour.title ?? 'Nuovo tour',
      destination: tour.destination ?? '',
      description: tour.description ?? '',
      departureInfo: tour.departureInfo ?? '',
      dateISO: tour.dateISO ?? new Date().toISOString(),
      pricePerPersonCents: tour.pricePerPersonCents ?? 0,
      imageUrl: tour.imageUrl
    };
    if (existingIndex >= 0) db.tours[existingIndex] = full; else db.tours.push(full);
    this.db = db;
    return full;
  }

  deleteTour(id: string) {
    const db = this.db;
    db.tours = db.tours.filter(t => t.id !== id);
    this.db = db;
  }

  upsertMeal(meal: Partial<Meal> & { id?: string }): Meal {
    const db = this.db;
    const id = meal.id ?? crypto.randomUUID();
    const idx = db.meals.findIndex(m => m.id === id);
    const full: Meal = {
      id,
      name: meal.name ?? 'Nuovo piatto',
      description: meal.description ?? '',
      priceCents: meal.priceCents ?? 0
    };
    if (idx >= 0) db.meals[idx] = full; else db.meals.push(full);
    this.db = db;
    return full;
  }

  deleteMeal(id: string) {
    const db = this.db;
    db.meals = db.meals.filter(m => m.id !== id);
    this.db = db;
  }

  upsertUser(user: User) {
    const db = this.db;
    const i = db.users.findIndex(u => u.id === user.id);
    if (i >= 0) db.users[i] = user; else db.users.push(user);
    this.db = db;
  }

  getAllUsers(): User[] { return this.db.users; }

  setUserRole(userId: string, role: 'user' | 'admin') {
    const db = this.db;
    const i = db.users.findIndex(u => u.id === userId);
    if (i >= 0) {
      db.users[i] = { ...db.users[i], role };
      this.db = db;
    }
  }

  setCurrentUser(userId: string | undefined) {
    const db = this.db;
    db.currentUserId = userId;
    this.db = db;
  }

  getCurrentUser(): User | undefined {
    const { users, currentUserId } = this.db;
    return users.find(u => u.id === currentUserId);
  }

  createBooking(b: Omit<Booking, 'id' | 'createdAtISO'>): Booking {
    const db = this.db;
    const booking: Booking = { ...b, id: crypto.randomUUID(), createdAtISO: new Date().toISOString() };
    db.bookings.push(booking);
    this.db = db;
    return booking;
  }

  getUserBookings(userId: string): Booking[] {
    return this.db.bookings.filter(b => b.userId === userId);
  }
}


