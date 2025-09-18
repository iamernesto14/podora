import { Injectable, computed } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserRole } from '../../../../models/user-role.enum';
import { passwordMatchValidator } from '../../../../shared/validators/password-match.validator';
import { passwordStrengthValidator } from '../../../../shared/validators/password-strength.validator';

export interface SignUpForm {
  name: FormControl<string>;
  email: FormControl<string>;
  password: FormControl<string>;
  confirmPassword: FormControl<string>;
  role: FormControl<UserRole>;
}

@Injectable({
  providedIn: 'root',
})
export class SignUpFormService {
  constructor(private fb: FormBuilder) {}

  createForm(): FormGroup<SignUpForm> {
    return this.fb.nonNullable.group(
      {
        name: this.fb.nonNullable.control('', [
          Validators.required,
          Validators.minLength(2),
        ]),
        email: this.fb.nonNullable.control('', [
          Validators.required,
          Validators.email,
        ]),
        password: this.fb.nonNullable.control('', [
          Validators.required,
          passwordStrengthValidator(),
        ]),
        confirmPassword: this.fb.nonNullable.control('', [Validators.required]),
        role: this.fb.nonNullable.control(UserRole.User, [Validators.required]),
      },
      { validators: passwordMatchValidator('password', 'confirmPassword') }
    );
  }
  createSignals(form: FormGroup<SignUpForm>) {
    const value = toSignal(form.valueChanges, { initialValue: form.value });
    const isValid = computed(() => form.valid);

    return { value, isValid };
  }
}
