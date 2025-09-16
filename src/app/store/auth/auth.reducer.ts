import { createReducer, on } from "@ngrx/store";
import { AuthState } from "../../models/aut-state.model";
import * as AuthActions from "./auth.actions";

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
        ...state, isLoading: true, error: null })),

    //  Handle login Success action
    on(AuthActions.loginSuccess, (state, { user, token }) => ({
        ...state, user, token, isLoading: false, error: null })),

    //  Handle login Failure action
    on(AuthActions.loginFailure, (state, { error }) => ({
        ...state, isLoading: false, error })),

    //  Handle logout action
    on(AuthActions.logout, () => initialState)
)