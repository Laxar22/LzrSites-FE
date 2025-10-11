import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MockAuthService } from '../services/mock-auth.service';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(MockAuthService);
  const router = inject(Router);
  const user = auth.currentUser();
  if (user?.role === 'admin') return true;
  router.navigateByUrl('/');
  return false;
};



