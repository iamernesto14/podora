// src/app/store/team-members/team-members.actions.ts
import { createActionGroup, props } from '@ngrx/store';
import { TeamMembersResponse } from '../../models/team-member.model';

export const TeamMembersActions = createActionGroup({
  source: 'Team Members',
  events: {
    // ================== Load ==================
    'Load Team Members': props<{ page: number }>(),
    'Load Team Members Success': props<{ response: TeamMembersResponse }>(),
    'Load Team Members Failure': props<{ error: string }>(),

    // ================== Delete ==================
    'Delete Team Member': props<{ id: number }>(),
    'Delete Team Member Success': props<{ id: number; message: string }>(),
    'Delete Team Member Failure': props<{ error: string }>(),
  },
});
