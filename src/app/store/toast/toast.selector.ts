import { createSelector } from "@ngrx/store";
import { ToastState } from "./toast.reducer";
import { AppState } from "../app.state";

export const selectToastState = (state: AppState) => state.toast;

export const selectAllToasts = createSelector(
    selectToastState,
    (state: ToastState) => state.toasts
);

export const selectToastCount = createSelector(
    selectToastState,
    (state: ToastState) => state.toasts.length
);