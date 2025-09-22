// src/app/features/admin-team/admin-team.component.ts
import { Component, signal, OnInit, inject, computed } from '@angular/core';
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
  Trash2,
  Twitter,
  Youtube,
} from 'lucide-angular';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-admin-team',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './admin-team.component.html',
  styleUrl: './admin-team.component.scss',
})
export class AdminTeamComponent implements OnInit {
  private store = inject(Store<AppState>);

  searchTerm = signal('');
  activeTab = signal<'all' | 'active' | 'inactive'>('all');

  // signals
  allMembers = toSignal(this.store.select(selectAllTeamMembers), {
    initialValue: [],
  });

  filteredMembers = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const tab = this.activeTab();
    let members = this.allMembers();

    if (tab === 'active') {
      members = members.filter((m: any) => m.status === 'active');
    } else if (tab === 'inactive') {
      members = members.filter((m: any) => m.status === 'inactive');
    }

    if (term) {
      members = members.filter(
        (m: any) =>
          m.name.toLowerCase().includes(term) ||
          m.role.toLowerCase().includes(term)
      );
    }

    return members;
  });

  // selection state
  selectedIds = signal<Set<number>>(new Set());

  isSelected = (id: number) => this.selectedIds().has(id);

  toggleSelect(id: number) {
    const current = new Set(this.selectedIds());
    if (current.has(id)) {
      current.delete(id);
    } else {
      current.add(id);
    }
    this.selectedIds.set(current);
  }

  toggleSelectAll(members: any[]) {
    if (this.selectedIds().size === members.length) {
      this.selectedIds.set(new Set());
    } else {
      this.selectedIds.set(new Set(members.map((m) => m.id)));
    }
  }

  // 🔹 updated to dispatch delete action
  deleteSelected() {
    const ids = Array.from(this.selectedIds());
    if (ids.length > 0) {
      ids.forEach((id) => {
        this.store.dispatch(TeamMembersActions.deleteTeamMember({ id }));
      });
      this.selectedIds.set(new Set());
    }
  }

  // pagination
  meta$ = this.store.select(selectTeamMembersMeta);
  pages$ = this.meta$.pipe(
    map((meta) =>
      meta ? Array.from({ length: meta.last_page }, (_, i) => i + 1) : []
    )
  );
  loading$ = this.store.select(selectTeamMembersLoading);
  error$ = this.store.select(selectTeamMembersError);

  // icons
  readonly icon = EllipsisVertical;
  readonly plus = Plus;
  readonly upload = CloudUpload;
  readonly search = Search;
  readonly trash = Trash2;

  platformIcons: Record<string, any> = {
    Instagram: Instagram,
    Facebook: Facebook,
    X: Twitter,
    Github: Github,
    LinkedIn: Linkedin,
    YouTube: Youtube,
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
