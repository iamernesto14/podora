import { createAction, props } from '@ngrx/store';
import { Toast } from '../../models/toast.model';

// Add a toast
export const addToast = createAction(
  '[Toast] Add Toast',
  props<{ toast: Toast }>()
);

// Remove a toast by ID
export const removeToast = createAction(
  '[Toast] Remove Toast',
  props<{ id: string }>()
);

// Clear all toasts
export const clearToasts = createAction('[Toast] Clear Toasts');
