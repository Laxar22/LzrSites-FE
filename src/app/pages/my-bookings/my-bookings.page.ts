import { Component, computed, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MockAuthService } from '../../services/mock-auth.service';
import { MockStorageService } from '../../services/mock-storage.service';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe],
  template: `
  <h1>Le mie prenotazioni</h1>
  <div *ngIf="!user(); else list">
    <p>Per vedere la cronologia, effettua l'accesso.</p>
    <a routerLink="/auth">Vai al login</a>
  </div>
  <ng-template #list>
    <div class="list">
      <div class="item" *ngFor="let b of bookings()">
        <div class="title">
          <strong>{{tourTitle(b.tourId)}}</strong>
          <span class="muted">{{b.createdAtISO | date:'medium'}}</span>
        </div>
        <div class="row">
          <span>Persone: <strong>{{b.peopleCount}}</strong></span>
          <span>Totale: <strong>{{(b.totalCents/100) | currency:'EUR'}}</strong></span>
          <span *ngIf="b.depositCents">Acconto: <strong>{{(b.depositCents/100) | currency:'EUR'}}</strong></span>
          <a [routerLink]="['/booking', b.id]">Dettaglio</a>
        </div>
      </div>
    </div>
  </ng-template>
  `,
  styles: [`
    .list{display:flex;flex-direction:column;gap:10px}
    .item{background:#fff;border:1px solid var(--border);border-radius:8px;padding:12px}
    .item .title{display:flex;justify-content:space-between}
    .muted{color:var(--muted)}
    .row{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
  `]
})
export class MyBookingsPage {
  private readonly auth = inject(MockAuthService);
  private readonly store = inject(MockStorageService);
  user = this.auth.currentUser;
  bookings = computed(() => this.user() ? this.store.getUserBookings(this.user()!.id).slice().reverse() : []);
  tourTitle = (id: string) => this.store.getTour(id)?.title || 'Tour';
}



