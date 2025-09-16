import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import {
  selectError,
  selectIsAuthenticated,
  selectLoading,
  
} from '../../../store/auth/auth.selectors';
import { login } from '../../../store/auth/auth.actions';
import { AppState } from '../../../store/app.state';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastService } from '../../../core/services/toast/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm: FormGroup;
  showPassword = false;
  rememberMe = false;
  isLoading$: Observable<boolean>;
  error$: Observable<string | null>;

  private store = inject(Store<AppState>);
  private toast = inject(ToastService);

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });

    this.isLoading$ = this.store.select(selectLoading);
    this.error$ = this.store.select(selectError);

    // ✅ Show success toast when status = 'authenticated'
    this.store
      .select(selectIsAuthenticated)
      .pipe(takeUntilDestroyed())
      .subscribe((status) => {
        if (status) {
          this.toast.success('✅ Login successful');
        }
      });

    // ✅ Show error toast when error exists
    this.error$.pipe(takeUntilDestroyed()).subscribe((err) => {
      if (err) {
        this.toast.error(err);
      }
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      this.store.dispatch(login({ email, password }));
    } else {
      this.markFormGroupTouched();
      this.toast.error('Please fill out all required fields correctly');
    }
  }

  continueWithGoogle() {
    console.log('Continue with Google');
    // Handle Google OAuth here
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleRememberMe() {
    this.rememberMe = !this.rememberMe;
  }

  private markFormGroupTouched() {
    Object.keys(this.loginForm.controls).forEach((key) => {
      this.loginForm.get(key)?.markAsTouched();
    });
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }
}
