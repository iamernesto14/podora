// src/app/store/team-members/team-members.selectors.ts
import { createSelector } from '@ngrx/store';
import { AppState } from '../app.state';
import { TeamMembersState } from './team-members.reducer';

// Selects the whole teamMembers slice
export const selectTeamMembersState = (state: AppState): TeamMembersState =>
  state.teamMembers;

// Selects array of members
export const selectAllTeamMembers = createSelector(
  selectTeamMembersState,
  (state) => state.data
);

// Selects meta (pagination info)
export const selectTeamMembersMeta = createSelector(
  selectTeamMembersState,
  (state) => state.meta
);

// Selects loading flag
export const selectTeamMembersLoading = createSelector(
  selectTeamMembersState,
  (state) => state.loading
);

// Selects error message
export const selectTeamMembersError = createSelector(
  selectTeamMembersState,
  (state) => state.error
);

// Derived selectors
export const selectTotalTeamMembers = createSelector(
  selectTeamMembersMeta,
  (meta) => meta?.total ?? 0
);

export const selectCurrentPage = createSelector(
  selectTeamMembersMeta,
  (meta) => meta?.page ?? 1
);

export const selectLastPage = createSelector(
  selectTeamMembersMeta,
  (meta) => meta?.last_page ?? 1
);
