import { createActionGroup, props } from '@ngrx/store';
import {
  TeamMember,
  TeamMemberRequest,
  TeamMembersResponse,
} from '../../models/team-member.model';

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

    // ================= Create ===================
    // ✅ Added optional message
    'Create Team Member': props<{ member: TeamMemberRequest }>(),
    'Create Team Member Success': props<{
      member: TeamMember;
      message?: string;
    }>(),
    'Create Team Member Failure': props<{ error: string }>(),

    // ================== Update ==================
    // ✅ Added optional message
    'Update Team Member': props<{ id: number; member: TeamMemberRequest }>(),
    'Update Team Member Success': props<{
      member: TeamMember;
      message?: string;
    }>(),
    'Update Team Member Failure': props<{ error: string }>(),
  },
});
