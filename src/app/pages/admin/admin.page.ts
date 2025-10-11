import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockStorageService } from '../../services/mock-storage.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <h1>Admin</h1>
  <h2>Utenti</h2>
  <div class="grid">
    <div class="card" *ngFor="let u of store.getAllUsers()">
      <div><strong>{{u.fullName}}</strong></div>
      <div class="muted">{{u.email}}</div>
      <label class="role">Ruolo:
        <select [(ngModel)]="u.role" (ngModelChange)="onRoleChange(u.id, $event)">
          <option value="user">user</option>
          <option value="admin">admin</option>
        </select>
      </label>
    </div>
  </div>

  <h2>Tour</h2>
  <div class="grid">
    <div class="card" *ngFor="let t of store.getAllTours()">
      <input [(ngModel)]="t.title" placeholder="Titolo" />
      <input [(ngModel)]="t.destination" placeholder="Destinazione" />
      <input [(ngModel)]="t.departureInfo" placeholder="Orario partenza" />
      <input [(ngModel)]="t.dateISO" placeholder="Data ISO" />
      <input type="number" [(ngModel)]="t.pricePerPersonCents" placeholder="Prezzo (centesimi)" />
      <input [(ngModel)]="t.imageUrl" placeholder="Immagine URL" />
      <div class="row">
        <button (click)="saveTour(t.id)">Salva</button>
        <button (click)="deleteTour(t.id)" style="background:#b02a37">Elimina</button>
      </div>
    </div>
    <div class="card">
      <button (click)="createTour()">+ Nuovo tour</button>
    </div>
  </div>

  <h2>Piatti</h2>
  <div class="grid">
    <div class="card" *ngFor="let m of store.getAllMeals()">
      <input [(ngModel)]="m.name" placeholder="Nome" />
      <input [(ngModel)]="m.description" placeholder="Descrizione" />
      <input type="number" [(ngModel)]="m.priceCents" placeholder="Prezzo (centesimi)" />
      <div class="row">
        <button (click)="saveMeal(m.id)">Salva</button>
        <button (click)="deleteMeal(m.id)" style="background:#b02a37">Elimina</button>
      </div>
    </div>
    <div class="card">
      <button (click)="createMeal()">+ Nuovo piatto</button>
    </div>
  </div>
  `,
  styles: [`
    .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
    .card{display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid var(--border);border-radius:8px;padding:12px}
    .row{display:flex;gap:8px}
    input{width:100%}
    .muted{color:var(--muted)}
    .role select{margin-left:8px}
  `]
})
export class AdminPage {
  store = inject(MockStorageService);

  saveTour(id: string){
    const t = this.store.getTour(id);
    if (t) this.store.upsertTour(t);
  }
  deleteTour(id: string){ this.store.deleteTour(id); }
  createTour(){ this.store.upsertTour({ title: 'Nuovo tour', destination: 'Italia', departureInfo: 'Domenica 06:00', pricePerPersonCents: 2000 }); }

  saveMeal(id: string){
    const m = this.store.getAllMeals().find(x => x.id === id);
    if (m) this.store.upsertMeal(m);
  }
  deleteMeal(id: string){ this.store.deleteMeal(id); }
  createMeal(){ this.store.upsertMeal({ name: 'Nuovo piatto', priceCents: 1000 }); }

  onRoleChange(userId: string, role: 'user'|'admin'){ this.store.setUserRole(userId, role); }
}


