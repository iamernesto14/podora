import { Component, effect, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppState } from '../../../store/app.state';
import { Store } from '@ngrx/store';
import { selectError, selectLoading } from '../../../store/auth/auth.selectors';
import { selectSuccessMessage } from '../../../store/confession/confession.selector';
import { confessionActions } from '../../../store/confession/confession.actions';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confession',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './confession.component.html',
  styleUrl: './confession.component.scss',
})
export class ConfessionComponent {
  confessionForm;

  // signals bound to store selectors
  loading = signal(false);
  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  constructor(private fb: FormBuilder, private store: Store<AppState>) {
    this.confessionForm = this.fb.group({
      content: ['', [Validators.required, Validators.minLength(5)]],
    });

    // subscribe to store via signal-like effect
    this.store.select(selectLoading).subscribe((v) => this.loading.set(v));
    this.store
      .select(selectSuccessMessage)
      .subscribe((v) => this.successMessage.set(v));
    this.store.select(selectError).subscribe((v) => this.errorMessage.set(v));

    // clear form on success
    effect(() => {
      if (this.successMessage()) {
        this.confessionForm.reset();
      }
    });
  }

  onSubmit() {
    if (this.confessionForm.invalid) return;

    const confession = {
      message: this.confessionForm.value.content ?? '',
      category: 'default', 
      emotion: 'neutral',  
    };
    this.store.dispatch(confessionActions.submitConfession({ confession }));
  }
}
