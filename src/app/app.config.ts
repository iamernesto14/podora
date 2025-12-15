import {
  ApplicationConfig,
  provideZoneChangeDetection,
  isDevMode,
  inject,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { metaReducers } from './store/meta-reducers/localstorage.metareducer';
import { routes } from './app.routes';
import { provideStore, Store } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { authReducer } from './store/auth/auth.reducer';
import { AuthEffects } from './store/auth/auth.effects';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { toastReducer } from './store/toast/toast.reducer';
import { teamMembersReducer } from './store/team-members/team-members.reducer';
import { TeamMembersEffects } from './store/team-members/team-members.effects';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { ConfessionEffects } from './store/confession/confession.effects';
import { confessionReducer } from './store/confession/confession.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([
        (req, next) => {
          const interceptor = new AuthInterceptor(inject(Store));
          const handler = { handle: next };
          return interceptor.intercept(req, handler);
        },
      ])
    ),
    provideStore(
      {
        auth: authReducer,
        toast: toastReducer,
        teamMembers: teamMembersReducer,
        confession: confessionReducer,
      },
      { metaReducers }
    ),
    provideEffects([AuthEffects, TeamMembersEffects, ConfessionEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
  ],
};
