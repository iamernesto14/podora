// src/app/store/team-members/team-members.reducer.ts
import { createReducer, on } from '@ngrx/store';
import { TeamMembersActions } from './team-members.actions';
import { TeamMember, TeamMembersMeta } from '../../models/team-member.model';

export interface TeamMembersState {
  data: TeamMember[];
  meta: TeamMembersMeta | null;
  loading: boolean;
  error: string | null;
}

export const initialState: TeamMembersState = {
  data: [],
  meta: null,
  loading: false,
  error: null,
};

export const teamMembersReducer = createReducer(
  initialState,

  // Load → set loading to true
  on(
    TeamMembersActions.loadTeamMembers,
    (state): TeamMembersState => ({
      ...state,
      loading: true,
      error: null,
    })
  ),

  // Success → update data + meta
  on(
    TeamMembersActions.loadTeamMembersSuccess,
    (state, { response }): TeamMembersState => ({
      ...state,
      data: response.data,
      meta: response.meta,
      loading: false,
      error: null,
    })
  ),

  // Failure → set error message
  on(
    TeamMembersActions.loadTeamMembersFailure,
    (state, { error }): TeamMembersState => ({
      ...state,
      loading: false,
      error,
    })
  )
);
