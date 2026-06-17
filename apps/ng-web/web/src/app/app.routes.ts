import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  // Layout sans sidebar (auth)
  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout.component')
        .then(m => m.AuthLayoutComponent),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/login/login.component')
            .then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/auth/register/register.component')
            .then(m => m.RegisterComponent)
      },
      {
        path: 'callback',
        loadComponent: () =>
          import('./features/auth/login/login.component')
            .then(m => m.LoginComponent)
      }
    ]
  },

  // Layout principal (avec sidebar) — protégé
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout.component')
        .then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component')
            .then(m => m.DashboardComponent)
      },
      {
        path: 'interventions',
        loadChildren: () =>
          import('./features/interventions/interventions.routes')
            .then(m => m.INTERVENTIONS_ROUTES)
      },
      {
        path: 'clients',
        loadChildren: () =>
          import('./features/clients/clients.routes')
            .then(m => m.CLIENTS_ROUTES)
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./features/users/users.routes')
            .then(m => m.USERS_ROUTES),
        canActivate: [roleGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'planning',
        loadComponent: () =>
          import('./features/planning/planning.component')
            .then(m => m.PlanningComponent)
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/notifications.component')
            .then(m => m.NotificationsComponent)
      }
    ]
  },

  // Route publique — portail client (sans guard)
  {
    path: 'portail',
    loadComponent: () =>
      import('./features/client-portal/client-portal.component')
        .then(m => m.ClientPortalComponent)
  },

  { path: '**', redirectTo: 'dashboard' }
];
