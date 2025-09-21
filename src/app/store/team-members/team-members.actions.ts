// src/app/store/team-members/team-members.actions.ts
import { createActionGroup, props } from '@ngrx/store';
import { TeamMembersResponse } from '../../models/team-member.model';


export const TeamMembersActions = createActionGroup({
  source: 'Team Members',
  events: {
    // Trigger loading
    'Load Team Members': props<{ page: number }>(),

    // Success
    'Load Team Members Success': props<{ response: TeamMembersResponse }>(),

    // Failure
    'Load Team Members Failure': props<{ error: string }>(),
  },
});
