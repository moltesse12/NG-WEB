import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: 'sign-in',
    loadComponent: () => import('./pages/sign-in/sign-in.component').then(m => m.SignInComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent),
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./pages/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent),
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./pages/reset-password/reset-password.component').then(m => m.ResetPasswordComponent),
  },
  {
    path: '',
    loadComponent: () => import('./layouts/admin-layout.component').then(m => m.AdminLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'clients',
        loadComponent: () => import('./pages/clients/client-list.component').then(m => m.ClientListComponent),
      },
      {
        path: 'clients/new',
        loadComponent: () => import('./pages/clients/client-detail.component').then(m => m.ClientDetailComponent),
      },
      {
        path: 'clients/:id',
        loadComponent: () => import('./pages/clients/client-detail.component').then(m => m.ClientDetailComponent),
      },
      {
        path: 'interventions',
        loadComponent: () => import('./pages/interventions/intervention-list.component').then(m => m.InterventionListComponent),
      },
      {
        path: 'interventions/new',
        loadComponent: () => import('./pages/interventions/intervention-form.component').then(m => m.InterventionFormComponent),
      },
      {
        path: 'interventions/:id/edit',
        loadComponent: () => import('./pages/interventions/intervention-form.component').then(m => m.InterventionFormComponent),
      },
      {
        path: 'interventions/:id',
        loadComponent: () => import('./pages/interventions/intervention-detail.component').then(m => m.InterventionDetailComponent),
      },
      {
        path: 'planning',
        loadComponent: () => import('./pages/planning/planning.component').then(m => m.PlanningComponent),
      },
      {
        path: 'reports',
        loadComponent: () => import('./pages/reports/reports.component').then(m => m.ReportsComponent),
      },
      {
        path: 'settings',
        loadComponent: () => import('./pages/settings/settings.component').then(m => m.SettingsComponent),
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent),
      },
      {
        path: 'admin/users',
        loadComponent: () => import('./pages/admin-users/admin-users.component').then(m => m.AdminUsersComponent),
        canActivate: [adminGuard],
      },
      {
        path: 'stats',
        loadComponent: () => import('./pages/stats/stats.component').then(m => m.StatsComponent),
      },
      {
        path: 'notifications',
        loadComponent: () => import('./pages/notifications/notifications.component').then(m => m.NotificationsComponent),
      },
      {
        path: 'forbidden',
        loadComponent: () => import('./pages/forbidden/forbidden.component').then(m => m.ForbiddenComponent),
      },
    ],
  },
  { path: '**', redirectTo: '/dashboard' },
];
