import { bootstrapApplication } from '@angular/platform-browser';
import {  AppComponent } from './app/app';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { appRoutes } from './app/app.routes';
import { authInterceptor, authReducer, AuthEffects } from '@erp-fe/auth';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(appRoutes),
    provideHttpClient(withInterceptors([authInterceptor])),

    provideStore({
      auth: authReducer,
    }),
    provideEffects([AuthEffects]),
  ],
});