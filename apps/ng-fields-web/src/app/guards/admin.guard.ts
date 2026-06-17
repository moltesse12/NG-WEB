import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, take } from 'rxjs/operators';

export const adminGuard = () => {
  const router = inject(Router);
  const auth = inject(AuthService);
  return auth.user$.pipe(
    take(1),
    map(user => {
      const roles: string[] = user?.roles ?? [];
      if (!roles.includes('ROLE_ADMIN') && !roles.includes('ADMIN')) {
        return router.createUrlTree(['/forbidden']);
      }
      return true;
    })
  );
};
