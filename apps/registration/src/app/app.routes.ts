import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () => import('@erp-fe/auth').then((m) => m.LoginComponent),
  },
];
