import { createAction, props } from "@ngrx/store";
import { User } from "../../models/auth.model";

export const login = createAction('[Auth] Login', props<{ email: string; password: string }>());
export const loginSuccess = createAction('[Auth] Login Success', props<{ user: User; token: string }>());
export const loginFailure = createAction('[Auth] Login Failure', props<{ error: string }>());
export const restoreAuth = createAction(
  '[Auth] Restore Auth',
  props<{ user: User | null; token: string }>()
);
// 🔹 Trigger logout
export const logout = createAction('[Auth] Logout');

// 🔹 Logout success
export const logoutSuccess = createAction(
  '[Auth] Logout Success',
);

// 🔹 Logout failure
export const logoutFailure = createAction(
  '[Auth] Logout Failure',
  props<{ error: string }>()
);