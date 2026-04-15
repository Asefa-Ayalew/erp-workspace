import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs/operators';
import { AuthFacade } from '../store/facades/auth.facade';


export const authGuard: CanActivateFn = () => {
  const facade = inject(AuthFacade);
  const router = inject(Router);

  return facade.isAuthenticated$.pipe(
    map((isAuth) => {
      if (!isAuth) {
        return router.createUrlTree(['/auth/login']);
      }
      return true;
    })
  );
};