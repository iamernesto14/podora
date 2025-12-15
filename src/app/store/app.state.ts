
import { AuthState } from './auth/auth.reducer';
import { ConfessionState } from './confession/confession.reducer';
import { TeamMembersState } from './team-members/team-members.reducer';
import { ToastState } from './toast/toast.reducer';

export interface AppState {
  auth: AuthState;
  toast: ToastState;
  teamMembers: TeamMembersState;
  confession: ConfessionState;
}
