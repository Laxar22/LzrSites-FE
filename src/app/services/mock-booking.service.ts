import { Injectable, signal } from '@angular/core';
import { Booking, BookingMealItem, Meal, PaymentMethod, Tour } from '../models';
import { MockStorageService } from './mock-storage.service';
import { MockAuthService } from './mock-auth.service';

interface CartState {
  tourId?: string;
  peopleCount: number;
  meals: BookingMealItem[];
  paymentMethod: PaymentMethod;
}

@Injectable({ providedIn: 'root' })
export class MockBookingService {
  private readonly stateSig = signal<CartState>({ peopleCount: 1, meals: [], paymentMethod: 'card' });

  constructor(private readonly store: MockStorageService, private readonly auth: MockAuthService) {}

  state = this.stateSig.asReadonly();

  reset(tourId?: string) { this.stateSig.set({ tourId, peopleCount: 1, meals: [], paymentMethod: 'card' }); }
  setTour(tourId: string) { this.stateSig.update(s => ({ ...s, tourId })); }
  setPeopleCount(n: number) { this.stateSig.update(s => ({ ...s, peopleCount: Math.max(1, Math.min(50, Math.floor(n))) })); }
  setPayment(m: PaymentMethod) { this.stateSig.update(s => ({ ...s, paymentMethod: m })); }
  setMeal(mealId: string, quantity: number) {
    this.stateSig.update(s => {
      const meals = [...s.meals];
      const i = meals.findIndex(m => m.mealId === mealId);
      if (quantity <= 0) {
        if (i >= 0) meals.splice(i, 1);
      } else if (i >= 0) {
        meals[i] = { mealId, quantity };
      } else {
        meals.push({ mealId, quantity });
      }
      return { ...s, meals };
    });
  }

  getPricing(tour: Tour): { peopleSubtotal: number; mealsSubtotal: number; total: number; deposit?: number } {
    const s = this.stateSig();
    const peopleSubtotal = tour.pricePerPersonCents * s.peopleCount;
    const mealsSubtotal = s.meals.reduce((sum, it) => {
      const meal = this.store.getAllMeals().find(m => m.id === it.mealId) as Meal | undefined;
      return sum + (meal ? meal.priceCents * it.quantity : 0);
    }, 0);
    const total = peopleSubtotal + mealsSubtotal;
    const deposit = s.paymentMethod === 'cash' ? Math.round(total * 0.2) : undefined; // 20% acconto
    return { peopleSubtotal, mealsSubtotal, total, deposit };
  }

  confirm(tour: Tour): Booking | undefined {
    const user = this.auth.currentUser();
    if (!user) return undefined;
    const s = this.stateSig();
    const pricing = this.getPricing(tour);
    const booking = this.store.createBooking({
      userId: user.id,
      tourId: tour.id,
      peopleCount: s.peopleCount,
      meals: s.meals,
      paymentMethod: s.paymentMethod,
      totalCents: pricing.total,
      depositCents: pricing.deposit
    });
    this.reset();
    return booking;
  }
}



