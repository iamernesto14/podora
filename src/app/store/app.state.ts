
import { AuthState } from './auth/auth.reducer';
import { TeamMembersState } from './team-members/team-members.reducer';
import { ToastState } from './toast/toast.reducer';

export interface AppState {
  auth: AuthState;
  toast: ToastState;
  teamMembers: TeamMembersState;
}
