
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { catchError, map, mergeMap, of } from 'rxjs';
import { ConfessionService } from '../../core/services/confession/confession.service';
import { confessionActions } from './confession.actions';

@Injectable()
export class ConfessionEffects {
  private actions$ = inject(Actions);
  private confessionService = inject(ConfessionService);

  submitConfession$ = createEffect(() =>
    this.actions$.pipe(
      ofType(confessionActions.submitConfession),
      mergeMap(({ confession }) =>
        this.confessionService.postConfession(confession).pipe(
          map((response) =>
            confessionActions.submitConfessionSuccess({
              message: response.message,
              confession: response.confession,
            })
          ),
          catchError((error) =>
            of(
              confessionActions.submitConfessionFailure({
                error: error.error?.error || 'An unexpected error occurred.',
              })
            )
          )
        )
      )
    )
  );
}
