import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, exhaustMap, map, tap, withLatestFrom } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth/auth.service';
import * as AuthActions from './auth.actions';
import { Router } from '@angular/router';
import { selectAuthToken } from './auth.selectors';
import { Store } from '@ngrx/store';
import { ToastService } from '../../core/services/toast/toast.service';
@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);
  private store = inject(Store);
  private toast = inject(ToastService);

  // 🔹 Effect for login
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      exhaustMap(({ email, password }) =>
        this.authService.login(email, password).pipe(
          map((response) =>
            AuthActions.loginSuccess({
              user: response.data.user,
              token: response.data.token,
            })
          ),
          catchError((error) =>
            of(
              AuthActions.loginFailure({
                error: error?.error?.message || error.message || 'Login failed',
              })
            )
          )
        )
      )
    )
  );

  // auth.effects.ts
  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(({ token, user }) => {
          this.router.navigate(['/admin/dashboard']);
        })
      ),
    { dispatch: false }
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      withLatestFrom(this.store.select(selectAuthToken)),
      exhaustMap(([_, token]) => {
        if (!token) {
          return of(
            AuthActions.logoutFailure({ error: 'No token found in store' })
          );
        }

        return this.authService.logout(token).pipe(
          map((response) =>
            AuthActions.logoutSuccess()
          ),
          catchError((error) =>
            of(
              AuthActions.logoutFailure({
                error:
                  error?.error?.message || error.message || 'Logout failed',
              })
            )
          )
        );
      })
    )
  );

  // 🔹 On logout success → redirect
  logoutSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logoutSuccess),
        tap(() => {
          this.toast.success('Logout successful');
          this.router.navigate(['/login']);
        })
      ),
    { dispatch: false }
  );
}
