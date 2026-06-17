import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { map, take } from 'rxjs/operators';

export const authGuard = () => {
  const router = inject(Router);
  const oidc = inject(OidcSecurityService);
  return oidc.checkAuth().pipe(
    take(1),
    map(({ isAuthenticated }) => {
      if (!isAuthenticated) {
        return router.createUrlTree(['/sign-in']);
      }
      return true;
    })
  );
};
