import {
  ApplicationConfig,
  provideZoneChangeDetection,
  isDevMode,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { metaReducers } from './store/meta-reducers/localstorage.metareducer';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { authReducer } from './store/auth/auth.reducer';
import { AuthEffects } from './store/auth/auth.effects';
import { provideHttpClient } from '@angular/common/http';
import { toastReducer } from './store/toast/toast.reducer';
import { teamMembersReducer } from './store/team-members/team-members.reducer';
import { TeamMembersEffects } from './store/team-members/team-members.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore(
      {
        auth: authReducer,
        toast: toastReducer,
        teamMembers: teamMembersReducer,
      },
      { metaReducers }
    ),
    provideEffects([AuthEffects, TeamMembersEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    
  ],
};
