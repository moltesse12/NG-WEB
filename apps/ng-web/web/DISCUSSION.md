# Discussion — NG-WEB (Frontend Angular NG-Fields)

> **Projet :** NG-Fields — Digitalisation des interventions terrain  
> **Frontend :** Angular 22 (standalone) — application NG-WEB  
> **Repo :** [https://github.com/moltesse12/NG-WEB.git](https://github.com/moltesse12/NG-WEB.git)  
> **Discussions générées avec :** Claude IA 4.8  
> **Période :** Sprint V01-S1 (J-5 → 22 juin 2026)

---

## Table des matières

1. [Claude 1 — Analyse du template Next.js + proposition d'architecture](#claude-1)
2. [Claude 2 — Ajustement de l'architecture + commandes d'initialisation](#claude-2)
3. [Bloc 1 — Fondation : 12 fichiers implémentés](#bloc-1)
4. [Claude 3 — Vérification + Bloc 2 — Layouts](#claude-3)

---

## <a name="claude-1"></a>Claude 1 — Analyse du template Next.js + proposition d'architecture

**Résumé :** Analyse complète du template Next.js Shadcn UI, sélection des fonctionnalités pertinentes et proposition d'une hiérarchie Angular pour NG-Fields.

### Fonctionnalités du template Next.js (Site de référence)

Le template étudié est **[arhamkhnz/next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard)** avec son déploiement sur **[Studio Admin](https://next-shadcn-admin-dashboard.vercel.app/dashboard/default-v1)**.

**Dashboards disponibles :**
- Default, CRM, Finance, Analytics, Productivity, E-commerce, Academy, Logistics
- Variantes Legacy : Default V1, CRM V1, Finance V1, Analytics V1

**Pages disponibles :** Email, Chat, Calendar, Kanban, Invoice, Users, Roles

**Auth :** 4 écrans — Login V1, Login (new), Register V1, Register (new)

**Fonctionnalités transverses :**
- Sidebar collapsible
- Dark/Light mode avec presets (Tangerine, Brutalist, Soft Pop)
- Command palette (`⌘J`)
- Theme presets
- Layouts flexibles (largeur variable)
- Responsive mobile
- RBAC config-driven (planifié)

### Ce qui est retiré / ignoré

| Fonctionnalité | Action |
|---|---|
| Dashboards CRM, Finance, Analytics, Productivity, E-commerce, Academy, Logistics | ❌ Retiré — Seul **Default V1** est conservé, adapté NG-Fields |
| Pages Email, Chat, Kanban, Invoice | ❌ Retiré — Hors périmètre |
| Login V1 / Register V1 | ✅ Conservé — mais redirige vers **Keycloak** (port 9090), pas de formulaire local |
| Default V1 | ✅ Conservé — Sera adapté au domaine NG-Fields |
| Sidebar collapsible | ✅ Conservé |
| Dark / Light mode | ✅ Conservé |

### Hiérarchie proposée (première version)

```
apps/web/src/
├── app/
│   ├── core/                         ← singleton, instancié une fois
│   │   ├── auth/
│   │   │   ├── auth.config.ts        ← config Keycloak (port 9090)
│   │   │   ├── auth.service.ts       ← login / logout / token
│   │   │   └── auth.interceptor.ts   ← injection Bearer Token
│   │   └── guards/
│   │       ├── auth.guard.ts
│   │       └── role.guard.ts         ← ADMIN / MANAGER / TECHNICIAN
│   │
│   ├── shared/                       ← réutilisé par ≥ 2 features
│   │   ├── components/ (stat-card, data-table, page-header, status-badge)
│   │   ├── models/ (intervention, client, user)
│   │   └── pipes/ (duration-minutes, status-label, date-fr)
│   │
│   ├── layouts/                      ← 2 coques visuelles
│   │   ├── auth-layout/              ← page centrée, sans sidebar
│   │   └── main-layout/ (sidebar, header)
│   │
│   ├── features/                     ← lazy-loadées
│   │   ├── auth/ (login, register)
│   │   ├── dashboard/
│   │   ├── interventions/
│   │   ├── clients/
│   │   ├── users/ (ADMIN uniquement)
│   │   ├── planning/
│   │   ├── notifications/
│   │   └── client-portal/ (route publique, sans guard)
│   │
│   ├── app.routes.ts
│   ├── app.config.ts
│   └── app.component.ts
```

**Réaction de l'utilisateur :** "J'aime pas cette hiérarchie, je veux une plus facile à comprendre."

---

## <a name="claude-2"></a>Claude 2 — Ajustement de l'architecture + commandes d'initialisation

### Hiérarchie finale validée

```
apps/ng-web/web/src/
├── app/
│   ├── core/
│   │   ├── auth/
│   │   │   ├── auth.config.ts          ← issuer: localhost:9090
│   │   │   ├── auth.service.ts         ← login / logout / roles
│   │   │   └── auth.interceptor.ts     ← Bearer Token automatique
│   │   └── guards/
│   │       ├── auth.guard.ts
│   │       └── role.guard.ts
│   │
│   ├── shared/
│   │   ├── components/
│   │   │   ├── stat-card/
│   │   │   ├── data-table/
│   │   │   ├── page-header/
│   │   │   └── status-badge/
│   │   ├── models/
│   │   │   ├── intervention.model.ts
│   │   │   ├── client.model.ts
│   │   │   └── user.model.ts
│   │   └── pipes/
│   │       ├── duration-minutes.pipe.ts
│   │       ├── status-label.pipe.ts
│   │       └── date-fr.pipe.ts
│   │
│   ├── layouts/
│   │   ├── auth-layout/
│   │   │   └── auth-layout.component.ts
│   │   └── main-layout/
│   │       ├── main-layout.component.ts
│   │       ├── sidebar/
│   │       │   └── sidebar.component.ts
│   │       └── header/
│   │           └── header.component.ts
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/           ← Login V1 → bouton → Keycloak 9090
│   │   │   └── register/        ← Register V1 → bouton → Keycloak 9090
│   │   ├── dashboard/           ← Default V1 adapté NG-Fields
│   │   ├── interventions/
│   │   ├── clients/
│   │   ├── users/               ← rôle ADMIN uniquement
│   │   ├── planning/
│   │   ├── notifications/
│   │   └── client-portal/       ← route publique, sans guard
│   │
│   ├── app.routes.ts
│   ├── app.config.ts
│   └── app.component.ts
│
├── assets/
│   ├── icons/
│   └── logo/
│
├── environments/
│   ├── environment.ts           ← dev (localhost)
│   └── environment.prod.ts
│
└── styles/
    ├── _variables.css
    └── styles.css
```

### Décisions d'architecture validées

| Décision | Valeur |
|---|---|
| **Port Keycloak** | `localhost:9090` (pas le standard 8080) |
| **Design system** | Angular Material 17+ + Tailwind CSS |
| **Icons** | Lucide Angular (équivalent Shadcn) |
| **Style** | CSS (pas SCSS) avec Tailwind CSS v4 configless |

### Stack technique finale

| Technologie | Version |
|---|---|
| **Angular** | ^22.0.1 (standalone, sans NgModule) |
| **TypeScript** | ~6.0.3 |
| **Styles** | CSS + Tailwind CSS v4 (configless, via `@tailwindcss/postcss`) |
| **Auth** | `angular-oauth2-oidc` ^22.0.0 (Keycloak) |
| **UI** | Angular Material ^22.0.1 + Lucide icons |
| **Tableaux** | AG Grid ^35.3.1 (ag-grid-angular + ag-grid-community) |
| **Graphiques** | Chart.js ^4.5.1 + ng2-charts ^10.0.0 |
| **Tests** | Vitest ^4.0.8 (via `@angular/build:unit-test`) |
| **Build** | `@angular/build:application` (app builder, vite) |
| **Node** | npm 11.12.0 |

### Ports locaux

| Service | URL |
|---|---|
| Frontend (dev) | `http://localhost:4200` |
| API Spring Boot | `http://localhost:8081/api` → **corrigé plus tard en `http://localhost:8080/api`** |
| Keycloak | `http://localhost:9090` |

### Ordre d'implémentation

```
Bloc 1 — Fondation (12 fichiers)
  styles/ → app.config.ts + app.routes.ts → core/auth/ → core/guards/

Bloc 2 — Layouts (4 fichiers)
  auth-layout → sidebar → header → main-layout

Bloc 3 — Shared
  models/ → pipes/ → components/ (stat-card, status-badge, page-header, data-table)

Bloc 4 — Features
  auth/login+register → dashboard → interventions → clients → users
  → planning+notifications → client-portal
```

---

## <a name="bloc-1"></a>Bloc 1 — Fondation : 12 fichiers implémentés

### Fichier 1 : `src/styles/_variables.css`

```css
:root {
  /* Couleurs NG-STARs */
  --color-spaceblue: #154963;
  --color-spaceblue-light: #1a5f80;
  --color-spaceblue-dark: #0e3347;
  --color-auroraglow: #9AC57B;
  --color-auroraglow-light: #b3d49a;
  --color-auroraglow-dark: #7aaa5a;
  --color-light: #C6DFE9;
  --color-dark: #080F15;

  /* Sidebar */
  --sidebar-width: 240px;
  --sidebar-collapsed-width: 64px;

  /* Transitions */
  --transition-speed: 200ms;
}

[data-theme="light"] {
  --bg-primary: #f8fafc;
  --bg-secondary: #ffffff;
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --border-color: #e2e8f0;
  --card-bg: #ffffff;
}

[data-theme="dark"] {
  --bg-primary: #080F15;
  --bg-secondary: #0d1b26;
  --text-primary: #e2e8f0;
  --text-secondary: #94a3b8;
  --border-color: #1e3a4a;
  --card-bg: #0d1b26;
}
```

### Fichier 2 : `src/styles/styles.css`

```css
@import 'tailwindcss';
@import './_variables.css';

* { box-sizing: border-box; }

html, body {
  height: 100%;
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color var(--transition-speed), color var(--transition-speed);
}

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: var(--color-spaceblue);
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover { background: var(--color-spaceblue-light); }

a, button { transition: all var(--transition-speed) ease; }
```

### Fichier 3 : `src/environments/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8081/api',
  keycloak: {
    issuer: 'http://localhost:9090/realms/ng-fields',
    redirectUri: 'http://localhost:4200/callback',
    clientId: 'ng-fields-web',
    scope: 'openid profile email roles offline_access',
    requireHttps: false
  }
};
```

### Fichier 4 : `src/environments/environment.prod.ts`

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.ng-fields.ngs.tg/api',
  keycloak: {
    issuer: 'https://auth.ng-fields.ngs.tg/realms/ng-fields',
    redirectUri: 'https://app.ng-fields.ngs.tg/callback',
    clientId: 'ng-fields-web',
    scope: 'openid profile email roles offline_access',
    requireHttps: true
  }
};
```

### Fichier 5 : `src/app/core/auth/auth.config.ts`

```typescript
import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from '../../../environments/environment';

export const authConfig: AuthConfig = {
  issuer: environment.keycloak.issuer,
  redirectUri: environment.keycloak.redirectUri,
  clientId: environment.keycloak.clientId,
  responseType: 'code',
  scope: environment.keycloak.scope,
  requireHttps: environment.keycloak.requireHttps,
  showDebugInformation: !environment.production,
  clearHashAfterLogin: true,
  pkce: true,
  strictDiscoveryDocumentValidation: false,
  oidc: true,
};
```

### Fichier 6 : `src/app/core/auth/auth.service.ts`

```typescript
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

  login(): void { this.oauthService.initCodeFlow(); }
  logout(): void { this.oauthService.logOut(); }

  get isAuthenticated(): boolean { return this.oauthService.hasValidAccessToken(); }
  get accessToken(): string { return this.oauthService.getAccessToken(); }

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
    } catch { return []; }
  }

  hasRole(role: string): boolean { return this.getRoles().includes(role); }
  hasAnyRole(roles: string[]): boolean {
    return roles.some(r => this.getRoles().includes(r));
  }
}
```

### Fichier 7 : `src/app/core/auth/auth.interceptor.ts`

```typescript
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const oauthService = inject(OAuthService);
  const token = oauthService.getAccessToken();
  if (token && !req.url.includes('/realms/')) {
    const authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next(authReq);
  }
  return next(req);
};
```

### Fichier 8 : `src/app/core/guards/auth.guard.ts`

```typescript
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isAuthenticated) return true;
  router.navigate(['/login']);
  return false;
};
```

### Fichier 9 : `src/app/core/guards/role.guard.ts`

```typescript
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (!authService.isAuthenticated) {
    router.navigate(['/login']);
    return false;
  }
  const requiredRoles: string[] = route.data?.['roles'] ?? [];
  if (requiredRoles.length === 0) return true;
  if (authService.hasAnyRole(requiredRoles)) return true;
  router.navigate(['/dashboard']);
  return false;
};
```

### Fichier 10 : `src/app/app.routes.ts`

```typescript
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  // Layout sans sidebar (auth)
  {
    path: '',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component')
      .then(m => m.AuthLayoutComponent),
    children: [
      { path: 'login', loadComponent: () => import('./features/auth/login/login.component')
        .then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./features/auth/register/register.component')
        .then(m => m.RegisterComponent) },
      { path: 'callback', loadComponent: () => import('./features/auth/login/login.component')
        .then(m => m.LoginComponent) }
    ]
  },

  // Layout principal (avec sidebar) — protégé
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component')
      .then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component')
        .then(m => m.DashboardComponent) },
      { path: 'interventions', loadChildren: () => import('./features/interventions/interventions.routes')
        .then(m => m.INTERVENTIONS_ROUTES) },
      { path: 'clients', loadChildren: () => import('./features/clients/clients.routes')
        .then(m => m.CLIENTS_ROUTES) },
      { path: 'users', loadChildren: () => import('./features/users/users.routes')
        .then(m => m.USERS_ROUTES), canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
      { path: 'planning', loadComponent: () => import('./features/planning/planning.component')
        .then(m => m.PlanningComponent) },
      { path: 'notifications', loadComponent: () => import('./features/notifications/notifications.component')
        .then(m => m.NotificationsComponent) }
    ]
  },

  // Route publique — portail client (sans guard)
  { path: 'portail', loadComponent: () => import('./features/client-portal/client-portal.component')
    .then(m => m.ClientPortalComponent) },

  { path: '**', redirectTo: 'dashboard' }
];
```

### Fichier 11 : `src/app/app.config.ts`

```typescript
import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { OAuthModule } from 'angular-oauth2-oidc';
import { routes } from './app.routes';
import { authInterceptor } from './core/auth/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimationsAsync(),
    importProvidersFrom(OAuthModule.forRoot())
  ]
};
```

### Fichier 12 : `src/app/app.component.ts`

```typescript
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`
})
export class AppComponent implements OnInit {
  private authService = inject(AuthService);
  async ngOnInit(): Promise<void> {
    await this.authService.init();
  }
}
```

---

## <a name="claude-3"></a>Claude 3 — Bloc 2 — Layouts (4 fichiers)

### Résumé de l'état du projet avant Bloc 2

- Projet migré Angular 21 → 22
- Chemin réel : `apps/ng-web/web/src/`
- `core/`, `layouts/`, `shared/pipes/` scaffoldés mais stubs vides
- `environnements/` renommé en `environments/` (fichiers en anglais)
- `styles/` en `.css` (pas `.scss`)
- Tailwind CSS v4 configless (`@import 'tailwindcss'`)
- `apiUrl` corrigé de `8081` → `8080`
- `pkce: true` retiré (PKCE activé par défaut dans angular-oauth2-oidc)

**⚠️ Note sur le thème :** Dark mode activé par défaut. Le thème toggle bascule `data-theme` sur `<html>`.

### Fichier 1 : `auth-layout.component.ts`

```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  template: `
    <div class="auth-shell">
      <div class="auth-card">
        <div class="auth-brand">
          <img src="assets/logo/ng-stars-logo.png" alt="NG-STARs" class="auth-logo" />
          <span class="auth-brand-name">NG-Fields</span>
        </div>
        <router-outlet />
      </div>
      <p class="auth-footer">© 2026 NG-STARs — Digitalisation des interventions terrain</p>
    </div>
  `,
  styles: [`
    .auth-shell {
      min-height: 100vh; display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      background: linear-gradient(160deg, var(--color-spaceblue-dark) 0%, var(--color-spaceblue) 100%);
      padding: 24px;
    }
    .auth-card {
      width: 100%; max-width: 420px; background: var(--card-bg);
      border-radius: 16px; padding: 40px 32px; box-shadow: 0 20px 50px rgba(0,0,0,0.25);
    }
    .auth-brand {
      display: flex; flex-direction: column; align-items: center; gap: 12px; margin-bottom: 28px;
    }
    .auth-logo { height: 48px; width: auto; }
    .auth-brand-name {
      font-size: 1.5rem; font-weight: 700; color: var(--text-primary); letter-spacing: -0.02em;
    }
    .auth-footer {
      margin-top: 24px; font-size: 0.8rem; color: var(--color-light); opacity: 0.7;
    }
  `]
})
export class AuthLayoutComponent {}
```

### Fichier 2 : `sidebar.component.ts`

```typescript
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideAngularModule, LayoutDashboard, Wrench, Users,
  UserCog, CalendarDays, Bell, ChevronLeft, ChevronRight
} from 'lucide-angular';
import { AuthService } from '../../../core/auth/auth.service';

interface NavItem {
  label: string; icon: any; route: string; roles?: string[];
}

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `...`, // sidebar collapsible complète
  styles: [`...`]
})
export class SidebarComponent {
  private authService = inject(AuthService);
  collapsed = signal(false);
  readonly ChevronLeftIcon = ChevronLeft;
  readonly ChevronRightIcon = ChevronRight;

  private allItems: NavItem[] = [
    { label: 'Tableau de bord', icon: LayoutDashboard, route: '/dashboard' },
    { label: 'Interventions', icon: Wrench, route: '/interventions' },
    { label: 'Clients', icon: Users, route: '/clients' },
    { label: 'Utilisateurs', icon: UserCog, route: '/users', roles: ['ADMIN'] },
    { label: 'Planning', icon: CalendarDays, route: '/planning' },
    { label: 'Notifications', icon: Bell, route: '/notifications' }
  ];

  visibleItems(): NavItem[] { /* filtre par rôle */ }
  toggle(): void { this.collapsed.set(!this.collapsed()); }
}
```

### Fichier 3 : `header.component.ts`

```typescript
import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Sun, Moon, LogOut, ChevronDown } from 'lucide-angular';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, LucideAngularModule],
  template: `...`, // header avec theme toggle + user menu + dropdown logout
  styles: [`...`]
})
export class HeaderComponent {
  private authService = inject(AuthService);
  menuOpen = signal(false);
  theme = signal<'light' | 'dark'>('dark');
  profile = computed(() => this.authService.userProfile);

  initials = computed(() => {
    const name = this.profile()?.name ?? '';
    return name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase() || '?';
  });

  primaryRole = computed(() => {
    const roles = this.profile()?.roles ?? [];
    if (roles.includes('ADMIN')) return 'Directeur';
    if (roles.includes('MANAGER')) return 'Manager';
    if (roles.includes('TECHNICIAN')) return 'Technicien';
    return 'Utilisateur';
  });

  readonly SunIcon = Sun;
  readonly MoonIcon = Moon;
  readonly LogOutIcon = LogOut;
  readonly ChevronDownIcon = ChevronDown;

  constructor() {
    const saved = localStorage.getItem('ng-fields-theme') as 'light' | 'dark' | null;
    const initial = saved ?? 'dark';
    this.theme.set(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }

  toggleTheme(): void { /* bascule data-theme + localStorage */ }
  logout(event: Event): void { /* stopPropagation + authService.logout() */ }
}
```

### Fichier 4 : `main-layout.component.ts`

```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HeaderComponent } from './header/header.component';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="layout-shell">
      <app-sidebar />
      <div class="layout-main">
        <app-header />
        <main class="layout-content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styles: [`
    .layout-shell { display: flex; height: 100vh; overflow: hidden; }
    .layout-main { flex: 1; display: flex; flex-direction: column; min-width: 0; }
    .layout-content { flex: 1; overflow-y: auto; padding: 24px; background: var(--bg-primary); }
  `]
})
export class MainLayoutComponent {}
```

---

## Évolution du projet (après Bloc 2)

### Corrections appliquées sur le code initial

| Problème | Solution |
|---|---|
| `LucideAngularModule` n'existe pas en v1.20.0 | Remplacé par imports de composants standalone individuels (`LucideSun`, `LucideMoon`, etc.) |
| `[attr.lucideXxx]=""` ne fonctionne pas avec des composants | Remplacé par `@if/@else` + `<svg lucideIcon>` avec `LucideDynamicIcon` |
| `environnements/` en français | Renommé en `environments/` avec fichiers en anglais |
| `apiUrl: 8081` | Corrigé en `8080` |
| `pkce: true` retiré | PKCE activé par défaut dans angular-oauth2-oidc |
| Dossier `assets/` vide | Logos à déposer dans `assets/logo/` (fallback à implémenter si absent) |

### Prochaines étapes prévues

```
Bloc 3 — Shared
  □ models/ (intervention.model.ts, client.model.ts, user.model.ts)
  □ pipes/ (duration-minutes, status-label, date-fr)
  □ components/ (stat-card, data-table, page-header, status-badge)

Bloc 4 — Features
  □ auth/login, auth/register
  □ dashboard/
  □ interventions/
  □ clients/
  □ users/ (ADMIN)
  □ planning/
  □ notifications/
  □ client-portal/ (public)
```

---

## Prompt type à utiliser pour chaque session opencode

```markdown
Contexte projet : [coller le contenu de CLAUDE.md]

Stack : Angular 22 standalone, angular-oauth2-oidc,
Angular Material, Tailwind CSS v4, AG Grid, Lucide icons

Ports locaux :
- Spring Boot API : http://localhost:8080/api
- Keycloak : http://localhost:9090

Couleurs :
- Spaceblue : #154963
- Auroraglow : #9AC57B
- Light : #C6DFE9
- Dark : #080F15

Tâche : Créer [NOM_FICHIER] avec [DESCRIPTION]
```

---

## Rappels importants

### Tailwind CSS v4 (configless)
- Pas de `tailwind.config.js` — l'import se fait via `@import 'tailwindcss'` dans `styles.css`
- Pas besoin d'`autoprefixer` ni de `postcss.config.js` — `@tailwindcss/postcss` gère tout

### Lucide Angular v1.20.0 (pas de module)
- Chaque icône est un **composant standalone** (sélecteur : `svg[lucideNomIcone]`)
- Import individuel : `import { LucideSun } from '@lucide/angular'` → `imports: [LucideSun]`
- Template : `<svg lucideSun [size]="18"></svg>`
- `LucideAngularModule` n'existe plus

### Auth
- `angular-oauth2-oidc` avec code flow
- PKCE activé par défaut (ne pas ajouter `pkce: true`)
- Keycloak sur port `9090` (pas le standard `8080`)
