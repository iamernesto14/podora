import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { RegisterRequest } from '../../../models/auth.model';
import { UserRole } from '../../../models/user-role.enum';
import { AuthFacade } from '../../../core/facade/auth.facade';
import { SignUpFormService } from '../../../core/services/form-service/sign-up-form/sign-up-form.service';
import { take } from 'rxjs';

interface SignUpForm {
  name: FormControl<string>;
  email: FormControl<string>;
  password: FormControl<string>;
  confirmPassword: FormControl<string>;
  role: FormControl<UserRole>;
}

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
})
export class SignUpComponent {
  signupForm: FormGroup<SignUpForm>;

  // UI state with signals
  showPassword = signal(false);
  showConfirmPassword = signal(false);
  isLoading = signal(false);

  // available roles
  readonly roles = [UserRole.User, UserRole.Admin];

  formValue;
  isFormValid;

  constructor(
    private signUpFormService: SignUpFormService,
    private authFacade: AuthFacade
  ) {
    // ✅ Create form first
    this.signupForm = this.signUpFormService.createForm();

    const { value, isValid } = this.signUpFormService.createSignals(
      this.signupForm
    );
    this.formValue = value;
    this.isFormValid = isValid;
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      const { name, email, password, confirmPassword, role } =
        this.signupForm.getRawValue();

      const payload: RegisterRequest = {
        name,
        email,
        password,
        password_confirmation: confirmPassword,
        role,
      };

      this.authFacade
        .register(payload, (loading) => this.isLoading.set(loading))
        .pipe(take(1))
        .subscribe();
    } else {
      this.markFormGroupTouched();
    }
  }

  togglePasswordVisibility() {
    this.showPassword.update((v) => !v);
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword.update((v) => !v);
  }

  private markFormGroupTouched(formGroup = this.signupForm) {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      control.updateValueAndValidity();
    });
  }

  signUpWithGoogle() {
    console.log('Sign up with Google');
    // TODO: Implement Google OAuth sign-up
  }

  // Form control getters (optional, could replace with signals)
  get name() {
    return this.signupForm.get('name');
  }
  get email() {
    return this.signupForm.get('email');
  }
  get password() {
    return this.signupForm.get('password');
  }
  get confirmPassword() {
    return this.signupForm.get('confirmPassword');
  }
  get role() {
    return this.signupForm.get('role');
  }
}
