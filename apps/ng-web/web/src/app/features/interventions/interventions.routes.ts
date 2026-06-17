import { Routes } from '@angular/router';

export const INTERVENTIONS_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./interventions.component').then(m => m.InterventionsComponent) }
];
