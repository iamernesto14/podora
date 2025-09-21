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
}
