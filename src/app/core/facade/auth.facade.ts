// src/app/core/facades/auth.facade.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, of, tap } from 'rxjs';
import { AuthService } from '../services/auth/auth.service';
import {
  RegisterRequest,
  RegisterResponse,
  RegisterError,
} from '../../models/auth.model';
import { ToastService } from '../services/toast/toast.service';

@Injectable({
  providedIn: 'root',
})
export class AuthFacade {
  constructor(
    private authService: AuthService,
    private toast: ToastService,
    private router: Router
  ) {}

  register(payload: RegisterRequest, onLoading: (loading: boolean) => void) {
    onLoading(true);

    return this.authService.register(payload).pipe(
      tap((res: RegisterResponse) => {
        this.toast.success(res.message);
        this.router.navigate(['/login']);
      }),
      catchError((errResponse: { status: number; error: RegisterError }) => {
        if (errResponse.status === 422) {
          const err = errResponse.error;
          const firstError =
            err.errors['email']?.[0] ||
            err.errors['password']?.[0] ||
            'Registration failed';

          this.toast.error(firstError);
          return of(null); // return a safe fallback
        }

        this.toast.error('Something went wrong. Please try again.');
        return of(null);
      }),
      finalize(() => onLoading(false))
    );
  }
}
