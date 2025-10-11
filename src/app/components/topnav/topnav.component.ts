import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MockAuthService } from '../../services/mock-auth.service';

@Component({
  selector: 'app-topnav',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <nav class="topnav">
    <a routerLink="/" class="brand">Lzr Tours</a>
    <span class="spacer"></span>
    <a routerLink="/my-bookings">Le mie prenotazioni</a>
    <a routerLink="/admin" *ngIf="auth.currentUser()?.role==='admin'">Admin</a>
    <a routerLink="/auth" *ngIf="!auth.currentUser()">Accedi</a>
    <span *ngIf="auth.currentUser()">Ciao, {{auth.currentUser()?.fullName}}</span>
    <button *ngIf="auth.currentUser()" (click)="auth.logout()">Esci</button>
  </nav>
  `,
  styles: [`
    .topnav{display:flex;align-items:center;gap:12px;padding:10px 0}
    .brand{font-weight:700;text-decoration:none;color:inherit}
    .spacer{flex:1}
  `]
})
export class TopnavComponent {
  auth = inject(MockAuthService);
}


