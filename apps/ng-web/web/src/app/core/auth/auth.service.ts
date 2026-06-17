import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { OAuthService } from 'angular-oauth2-oidc';
import { authConfig } from './auth.config';

export interface UserProfile {
  sub: string;
  name: string;
  email: string;
  preferred_username: string;
  roles: string[];
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private oauthService = inject(OAuthService);
  private router = inject(Router);

  async init(): Promise<void> {
    this.oauthService.configure(authConfig);
    await this.oauthService.loadDiscoveryDocumentAndTryLogin();

    if (this.oauthService.hasValidAccessToken()) {
      await this.router.navigate(['/dashboard']);
    }
  }

  login(): void {
    this.oauthService.initCodeFlow();
  }

  logout(): void {
    this.oauthService.logOut();
  }

  get isAuthenticated(): boolean {
    return this.oauthService.hasValidAccessToken();
  }

  get accessToken(): string {
    return this.oauthService.getAccessToken();
  }

  get userProfile(): UserProfile | null {
    const claims = this.oauthService.getIdentityClaims() as Record<string, unknown>;
    if (!claims) return null;

    return {
      sub: claims['sub'] as string,
      name: (claims['name'] || claims['preferred_username']) as string,
      email: claims['email'] as string,
      preferred_username: claims['preferred_username'] as string,
      roles: this.getRoles()
    };
  }

  getRoles(): string[] {
    const token = this.oauthService.getAccessToken();
    if (!token) return [];

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return (payload?.realm_access?.roles as string[]) || [];
    } catch {
      return [];
    }
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  hasAnyRole(roles: string[]): boolean {
    const userRoles = this.getRoles();
    return roles.some(r => userRoles.includes(r));
  }
}
