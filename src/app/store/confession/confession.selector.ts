// src/app/features/confessions/store/confession.selectors.ts
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ConfessionState } from './confession.reducer';

export const selectConfessionState =
  createFeatureSelector<ConfessionState>('confession');

export const selectLoading = createSelector(
  selectConfessionState,
  (state) => state.loading
);

export const selectSuccessMessage = createSelector(
  selectConfessionState,
  (state) => state.successMessage
);

export const selectError = createSelector(
  selectConfessionState,
  (state) => state.error
);

export const selectLastConfession = createSelector(
  selectConfessionState,
  (state) => state.lastConfession
);
