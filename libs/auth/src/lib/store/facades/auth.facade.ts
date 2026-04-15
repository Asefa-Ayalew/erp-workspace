import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import * as AuthActions from '../actions/auth.action';
import * as AuthSelectors from '../selectors/auth.selector';

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private store = inject(Store);

  user$ = this.store.select(AuthSelectors.selectUser);
  loading$ = this.store.select((state) => state.auth.loading);
  isAuthenticated$ = this.store.select(AuthSelectors.isAuthenticated);

  login(email: string, password: string) {
    this.store.dispatch(AuthActions.login({ email, password }));
  }

  logout() {
    this.store.dispatch(AuthActions.logout());
  }
}