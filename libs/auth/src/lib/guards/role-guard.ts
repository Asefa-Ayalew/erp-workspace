import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, tap } from 'rxjs/operators';
import { selectRoles } from '../store/selectors/auth.selector';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const store = inject(Store);
  const router = inject(Router);

  const requiredRoles = (route.data['roles'] ?? []) as string[];

  return store.select(selectRoles).pipe(
    map((roles) => requiredRoles.some((r) => roles.includes(r))),
    tap((hasAccess) => {
      if (!hasAccess) {
        router.navigate(['/unauthorized']);
      }
    }),
  );
};
