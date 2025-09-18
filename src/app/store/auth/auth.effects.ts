import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, exhaustMap, map, tap } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth/auth.service';
import * as AuthActions from './auth.actions';
import { Router } from '@angular/router';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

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

  // 🔹 Handle login success side-effects
  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(({ token }) => {
          // persist token securely (localStorage for now)
          localStorage.setItem('auth_token', token);

          // redirect user to dashboard
          this.router.navigate(['/admin/dashboard']);
        })
      ),
    { dispatch: false }
  );
}
