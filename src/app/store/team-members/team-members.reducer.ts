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

  // ================== Load ==================
  on(
    TeamMembersActions.loadTeamMembers,
    (state): TeamMembersState => ({
      ...state,
      loading: true,
      error: null,
    })
  ),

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

  on(
    TeamMembersActions.loadTeamMembersFailure,
    (state, { error }): TeamMembersState => ({
      ...state,
      loading: false,
      error,
    })
  ),

  // ================== Delete ==================
  on(
    TeamMembersActions.deleteTeamMember,
    (state): TeamMembersState => ({
      ...state,
      loading: true,
      error: null,
    })
  ),

  on(
    TeamMembersActions.deleteTeamMemberSuccess,
    (state, { id }): TeamMembersState => ({
      ...state,
      data: state.data.filter((member) => member.id !== id),
      loading: false,
      error: null,
    })
  ),

  on(
    TeamMembersActions.deleteTeamMemberFailure,
    (state, { error }): TeamMembersState => ({
      ...state,
      loading: false,
      error,
    })
  ),

  // ================== Create ==================
  on(
    TeamMembersActions.createTeamMember,
    (state): TeamMembersState => ({
      ...state,
      loading: true,
      error: null,
    })
  ),

  on(
    TeamMembersActions.createTeamMemberSuccess,
    (state, { member }): TeamMembersState => ({
      ...state,
      data: [member, ...state.data], // prepend new member
      loading: false,
      error: null,
    })
  ),

  on(
    TeamMembersActions.createTeamMemberFailure,
    (state, { error }): TeamMembersState => ({
      ...state,
      loading: false,
      error,
    })
  ),

  // ================== Update ==================
  on(
    TeamMembersActions.updateTeamMember,
    (state): TeamMembersState => ({
      ...state,
      loading: true,
      error: null,
    })
  ),

  on(
    TeamMembersActions.updateTeamMemberSuccess,
    (state, { member }): TeamMembersState => ({
      ...state,
      data: state.data.map((m) => (m.id === member.id ? member : m)),
      loading: false,
      error: null,
    })
  ),

  on(
    TeamMembersActions.updateTeamMemberFailure,
    (state, { error }): TeamMembersState => ({
      ...state,
      loading: false,
      error,
    })
  )
);
