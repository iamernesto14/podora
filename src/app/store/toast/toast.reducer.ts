import { createReducer, on } from '@ngrx/store';
import { addToast, removeToast, clearToasts } from './toast.actions';
import { Toast } from '../../models/toast.model';

export interface ToastState {
  toasts: Toast[];
}

export const initialState: ToastState = {
  toasts: [],
};

export const toastReducer = createReducer(
  initialState,

  // Add toast
  on(addToast, (state, { toast }) => ({
    ...state,
    toasts: [...state.toasts, toast],
  })),

  // Remove toast
  on(removeToast, (state, { id }) => ({
    ...state,
    toasts: state.toasts.filter((t) => t.id !== id),
  })),

  // Clear all toasts
  on(clearToasts, (state) => ({
    ...state,
    toasts: [],
  }))
);
