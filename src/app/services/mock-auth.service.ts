import { Injectable, signal } from '@angular/core';
import { MockStorageService } from './mock-storage.service';
import { User } from '../models';

@Injectable({ providedIn: 'root' })
export class MockAuthService {
  private readonly currentUserSig = signal<User | undefined>(undefined);

  constructor(private readonly store: MockStorageService) {
    this.currentUserSig.set(this.store.getCurrentUser());
  }

  currentUser = this.currentUserSig.asReadonly();

  register(email: string, fullName: string, password: string): User {
    const user: User = {
      id: crypto.randomUUID(),
      email: email.toLowerCase(),
      fullName,
      passwordHash: this.hash(password),
      role: this.store['db'].users.length === 0 ? 'admin' : 'user'
    };
    this.store.upsertUser(user);
    this.store.setCurrentUser(user.id);
    this.currentUserSig.set(user);
    return user;
  }

  login(email: string, password: string): User | undefined {
    const u = this.store['db'].users.find((x: User) => x.email === email.toLowerCase());
    if (u && u.passwordHash === this.hash(password)) {
      this.store.setCurrentUser(u.id);
      this.currentUserSig.set(u);
      return u;
    }
    return undefined;
  }

  logout() {
    this.store.setCurrentUser(undefined);
    this.currentUserSig.set(undefined);
  }

  private hash(s: string) { return btoa(unescape(encodeURIComponent(s))); }
}


