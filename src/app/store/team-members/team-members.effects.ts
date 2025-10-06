import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { TeamMembersActions } from './team-members.actions';
import { TeamMembersService } from '../../core/services/team-members/team-members.service';
import { ToastService } from '../../core/services/toast/toast.service';

@Injectable()
export class TeamMembersEffects {
  private actions$ = inject(Actions);
  private teamMembersService = inject(TeamMembersService);
  private toast = inject(ToastService);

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

  // ================== Create ==================
  createTeamMember$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TeamMembersActions.createTeamMember),
      switchMap(({ member }) =>
        this.teamMembersService.createTeamMember(member).pipe(
          map((res) =>
            TeamMembersActions.createTeamMemberSuccess({
              member: Array.isArray(res.data) ? res.data[0] : res.data,
              message: 'Team member created successfully!',
            })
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

  // ✅ Toast after create success
  createTeamMemberSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(TeamMembersActions.createTeamMemberSuccess),
        tap(({ message }) => this.toast.success(message ?? 'Operation successful'))
      ),
    { dispatch: false }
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
              message: 'Team member updated successfully!',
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

  // ✅ Toast after update success
  updateTeamMemberSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(TeamMembersActions.updateTeamMemberSuccess),
        tap(({ message }) => this.toast.success(message ?? 'Operation successful'))
      ),
    { dispatch: false }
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
              message: res.message ?? 'Team member deleted successfully!',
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

  // ✅ Toast after delete success
  deleteTeamMemberSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(TeamMembersActions.deleteTeamMemberSuccess),
        tap(({ message }) => this.toast.success(message))
      ),
    { dispatch: false }
  );

  // ================== Failure Toasts (shared) ==================
  failureToasts$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          TeamMembersActions.createTeamMemberFailure,
          TeamMembersActions.updateTeamMemberFailure,
          TeamMembersActions.deleteTeamMemberFailure,
          TeamMembersActions.loadTeamMembersFailure
        ),
        tap(({ error }) => this.toast.error(error))
      ),
    { dispatch: false }
  );
}
