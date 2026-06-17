import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, map } from 'rxjs';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { AuthUser } from '../models/user.model';
import { API_BASE_URL } from '../utils/constants';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly oidc = inject(OidcSecurityService);

  get user$(): Observable<AuthUser | null> {
    return this.oidc.userData$.pipe(
      map(u => {
        const data = u?.userData;
        if (!data) return null;
        return {
          id: data.sub,
          username: data.preferred_username,
          email: data.email,
          firstName: data.given_name,
          lastName: data.family_name,
          roles: data.realm_access?.roles ?? [],
        } as AuthUser;
      })
    );
  }

  get isAuthenticated$(): Observable<boolean> {
    return this.oidc.isAuthenticated$.pipe(map(r => r.isAuthenticated));
  }

  login(): void {
    this.oidc.authorize();
  }

  logout(): void {
    this.oidc.logoff().subscribe();
  }

  forgotPassword(email: string): Observable<void> {
    return this.http.post<void>(`${API_BASE_URL}/api/public/forgot-password`, { email }).pipe(
      catchError(err => { console.error('[AuthService] forgotPassword', err); return of(void 0); })
    );
  }

  resetPassword(token: string, newPassword: string): Observable<void> {
    return this.http.post<void>(`${API_BASE_URL}/api/public/reset-password`, { token, newPassword }).pipe(
      catchError(err => { console.error('[AuthService] resetPassword', err); return of(void 0); })
    );
  }

  register(data: { username: string; email: string; firstName: string; lastName: string; password: string }): Observable<void> {
    return this.http.post<void>(`${API_BASE_URL}/api/public/register`, data).pipe(
      catchError(err => { console.error('[AuthService] register', err); return of(void 0); })
    );
  }
}
