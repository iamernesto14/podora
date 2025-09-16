
import { AuthState } from './auth/auth.reducer';
import { ToastState } from './toast/toast.reducer';

export interface AppState {
  auth: AuthState;
  toast: ToastState;
}
