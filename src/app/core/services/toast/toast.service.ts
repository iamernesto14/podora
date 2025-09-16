// src/app/shared/toast/toast.service.ts
import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { v4 as uuidv4 } from 'uuid';
import { Toast } from '../../../models/toast.model';
import { AppState } from '../../../store/app.state';
import { addToast, removeToast } from '../../../store/toast/toast.actions';


@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private store = inject(Store<AppState>);

  show(
    message: string,
    type: 'success' | 'error' | 'info',
    duration = 3000
  ): void {
    const id = uuidv4();
    const toast: Toast = { id, message, type };

    // Dispatch add toast
    this.store.dispatch(addToast({ toast }));

    // Auto-remove after duration
    setTimeout(() => {
      this.store.dispatch(removeToast({ id }));
    }, duration);
  }

  success(message: string, duration = 3000): void {
    this.show(message, 'success', duration);
  }

  error(message: string, duration = 3000): void {
    this.show(message, 'error', duration);
  }

  info(message: string, duration = 3000): void {
    this.show(message, 'info', duration);
  }
}
