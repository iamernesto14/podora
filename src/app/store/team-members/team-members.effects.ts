// src/app/store/team-members/team-members.effects.ts
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { TeamMembersActions } from './team-members.actions';
import { TeamMembersService } from '../../core/services/team-members/team-members.service';

@Injectable()
export class TeamMembersEffects {
  private actions$ = inject(Actions);
  private teamMembersService = inject(TeamMembersService);

  // ================== Load ==================
  loadTeamMembers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TeamMembersActions.loadTeamMembers),
      switchMap(({ page }) =>
        this.teamMembersService.getTeamMembers(page).pipe(
          map((response) =>
            TeamMembersActions.loadTeamMembersSuccess({ response })
          ),
          catchError((error) =>
            of(
              TeamMembersActions.loadTeamMembersFailure({
                error: error.message ?? 'Failed to load team members',
              })
            )
          )
        )
      )
    )
  );

  // ================== Delete ==================
  deleteTeamMember$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TeamMembersActions.deleteTeamMember),
      switchMap(({ id }) =>
        this.teamMembersService.deleteTeamMember(id).pipe(
          map((res) =>
            TeamMembersActions.deleteTeamMemberSuccess({
              id,
              message: res.message,
            })
          ),
          catchError((error) =>
            of(
              TeamMembersActions.deleteTeamMemberFailure({
                error: error.message ?? 'Failed to delete team member',
              })
            )
          )
        )
      )
    )
  );

  // ================== Create ==================
  createTeamMember$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TeamMembersActions.createTeamMember),
      switchMap(({ member }) =>
        this.teamMembersService.createTeamMember(member).pipe(
          map((res) =>
            TeamMembersActions.createTeamMemberSuccess({ member: res.data[0] })
          ),
          catchError((error) =>
            of(
              TeamMembersActions.createTeamMemberFailure({
                error: error.message ?? 'Failed to create team member',
              })
            )
          )
        )
      )
    )
  );

  // ================== Update ==================
  updateTeamMember$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TeamMembersActions.updateTeamMember),
      switchMap(({ id, member }) =>
        this.teamMembersService.updateTeamMember(id, member).pipe(
          map((updatedMember) =>
            TeamMembersActions.updateTeamMemberSuccess({
              member: updatedMember,
            })
          ),
          catchError((error) =>
            of(
              TeamMembersActions.updateTeamMemberFailure({
                error: error.message ?? 'Failed to update team member',
              })
            )
          )
        )
      )
    )
  );
}
