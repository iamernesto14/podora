import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';
import { User } from '../../models/auth.model';

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  message?: string | null;
}


export const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
};

export const authReducer = createReducer(
  initialState,

  //  Handle login action
  on(AuthActions.login, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),

  //  Handle login Success action
  on(AuthActions.loginSuccess, (state, { user, token }) => ({
    ...state,
    user,
    token,
    isLoading: false,
    error: null,
  })),

  //  Handle login Failure action
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),

  on(AuthActions.restoreAuth, (state, { user, token }) => ({
    ...state,
    user,
    token,
    isLoading: false,
    error: null,
  })),

  //  Handle logout action
  on(AuthActions.logout, (state) => ({
    ...state,
    isLoading: true,
    error: null,
    message: null,
  })),
  on(AuthActions.logoutSuccess, () => ({
    ...initialState,
    message: 'Successfully logged out', // clear everything, but keep success msg
  })),
  on(AuthActions.logoutFailure, (state, { error }) => ({
    ...initialState,
    isLoading: false,
    error, 
  }))
);
