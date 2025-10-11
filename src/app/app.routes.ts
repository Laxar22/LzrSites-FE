import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'tours/:id', loadComponent: () => import('./pages/tour-detail/tour-detail.page').then(m => m.TourDetailPage) },
  { path: 'booking/:id', loadComponent: () => import('./pages/booking-confirmation/booking-confirmation.page').then(m => m.BookingConfirmationPage) },
  { path: 'auth', loadComponent: () => import('./pages/auth/auth.page').then(m => m.AuthPage) },
  { path: 'my-bookings', loadComponent: () => import('./pages/my-bookings/my-bookings.page').then(m => m.MyBookingsPage) },
  { path: 'admin', loadComponent: () => import('./pages/admin/admin.page').then(m => m.AdminPage), canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
