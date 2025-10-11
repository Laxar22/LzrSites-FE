import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MockAuthService } from '../../services/mock-auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
  <h1>Accedi o Registrati</h1>
  <div class="auth">
    <form (ngSubmit)="onLogin()" #loginForm="ngForm">
      <h3>Login</h3>
      <input name="email" [(ngModel)]="loginEmail" placeholder="Email" required />
      <input name="password" [(ngModel)]="loginPassword" placeholder="Password" type="password" required />
      <button type="submit">Entra</button>
    </form>
    <form (ngSubmit)="onRegister()" #regForm="ngForm">
      <h3>Registrati</h3>
      <input name="fullName" [(ngModel)]="regName" placeholder="Nome e Cognome" required />
      <input name="email" [(ngModel)]="regEmail" placeholder="Email" required />
      <input name="password" [(ngModel)]="regPassword" placeholder="Password" type="password" required />
      <button type="submit">Crea account</button>
    </form>
  </div>
  <a routerLink="/">Torna alla home</a>
  `,
  styles: [`
    .auth{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    form{display:flex;flex-direction:column;gap:8px;border:1px solid #ddd;padding:12px;border-radius:8px;background:#fff}
  `]
})
export class AuthPage {
  private readonly auth = inject(MockAuthService);
  private readonly router = inject(Router);

  loginEmail = '';
  loginPassword = '';
  regName = '';
  regEmail = '';
  regPassword = '';

  onLogin(){
    const u = this.auth.login(this.loginEmail, this.loginPassword);
    if (u) this.router.navigateByUrl('/');
    else alert('Credenziali non valide');
  }

  onRegister(){
    this.auth.register(this.regEmail, this.regName, this.regPassword);
    this.router.navigateByUrl('/');
  }
}



