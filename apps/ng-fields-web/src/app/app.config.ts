import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';
import { provideAuth, withAppInitializerAuthCheck, LogLevel } from 'angular-auth-oidc-client';
import { API_BASE_URL, AUTH_URL } from './utils/constants';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAuth({
      config: {
        configId: 'ng-fields-web',
        authority: AUTH_URL,
        redirectUrl: window.location.origin,
        postLogoutRedirectUri: window.location.origin,
        clientId: 'ng-fields-web',
        scope: 'openid profile email offline_access',
        responseType: 'code',
        silentRenew: true,
        useRefreshToken: true,
        renewTimeBeforeTokenExpiresInSeconds: 30,
        maxIdTokenIatOffsetAllowedInSeconds: 300,
        triggerRefreshWhenIdTokenExpired: true,
        secureRoutes: [`${API_BASE_URL}`],
        postLoginRoute: '/dashboard',
        logLevel: LogLevel.Debug,
      },
    }, withAppInitializerAuthCheck()),
  ],
};
