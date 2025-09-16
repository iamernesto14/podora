import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';
import { Observable } from 'rxjs';
import { Toast } from '../../../models/toast.model';
import { selectAllToasts } from '../../../store/toast/toast.selector';
import { removeToast } from '../../../store/toast/toast.actions';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast-notification',
  imports: [CommonModule],
  templateUrl: './toast-notification.component.html',
  styleUrl: './toast-notification.component.scss',
})
export class ToastNotificationComponent {
  private store = inject(Store<AppState>);
  toasts$: Observable<Toast[]> = this.store.select(selectAllToasts);

  dismiss(id: string) {
    this.store.dispatch(removeToast({ id }));
  }
}
