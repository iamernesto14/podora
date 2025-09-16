import { createFeatureSelector, createReducer, createSelector, on } from "@ngrx/store";
import { AuthState } from "../../models/aut-state.model";

export const authFeatureKey = 'auth';

// Select the entire Auth feature state
export const selectAuthState = createFeatureSelector<AuthState>(authFeatureKey);

// select the logged-in user
export const selectUser = createSelector(
    selectAuthState,
    (state: AuthState) => state.user
)

// select the auth token
export const selectAuthToken = createSelector(
    selectAuthState,
    (state: AuthState) => state.token
)

// select the auth loading state
export const selectLoading = createSelector(
    selectAuthState,
    (state: AuthState) => state.isLoading
)

// select the auth error state
export const selectError = createSelector(
    selectAuthState,
    (state: AuthState) => state.error
)

// check if user is authenticated
export const selectIsAuthenticated = createSelector(
    selectAuthState,
    (state: AuthState) => !!state.user && !!state.token
)