import { Component, signal, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';
import { TeamMembersActions } from '../../../store/team-members/team-members.actions';
import {
  selectAllTeamMembers,
  selectTeamMembersError,
  selectTeamMembersLoading,
  selectTeamMembersMeta,
} from '../../../store/team-members/team-member.selector';
import { CommonModule } from '@angular/common';
import { map } from 'rxjs';
import {
  CloudUpload,
  EllipsisVertical,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  LucideAngularModule,
  Plus,
  Search,
  Twitter,
  Youtube,
} from 'lucide-angular';

@Component({
  selector: 'app-admin-team',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './admin-team.component.html',
  styleUrl: './admin-team.component.scss',
})
export class AdminTeamComponent implements OnInit {
  private store = inject(Store<AppState>);

  // state
  activeTab = signal<'all' | 'active' | 'inactive'>('all');
  meta$ = this.store.select(selectTeamMembersMeta);
  teamMembers$ = this.store.select(selectAllTeamMembers);
  loading$ = this.store.select(selectTeamMembersLoading);
  error$ = this.store.select(selectTeamMembersError);

  // pagination
  pages$ = this.meta$.pipe(
    map((meta) =>
      meta ? Array.from({ length: meta.last_page }, (_, i) => i + 1) : []
    )
  );

  // ellipsis for actions column
  readonly icon = EllipsisVertical;
  readonly plus = Plus;
  readonly upload = CloudUpload;
  readonly search = Search;

  // icon mapper for social platforms
  platformIcons: Record<string, any> = {
    Instagram: Instagram,
    Facebook: Facebook,
    X: Twitter,
    Github: Github,
    LinkedIn: Linkedin,
    YouTube: Youtube, // capitalized because your API sends "YouTube"
  };

  ngOnInit(): void {
    this.store.dispatch(TeamMembersActions.loadTeamMembers({ page: 1 }));
  }

  changePage(page: number) {
    this.store.dispatch(TeamMembersActions.loadTeamMembers({ page }));
  }

  getIconForPlatform(platform: string) {
    return this.platformIcons[platform] || null;
  }
}
