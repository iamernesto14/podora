import {
  Component,
  signal,
  OnInit,
  inject,
  computed,
  ViewChild,
} from '@angular/core';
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
import { map, take } from 'rxjs';
import {
  CloudUpload,
  EllipsisVertical,
  LucideAngularModule,
  Plus,
  Search,
  Trash2,
} from 'lucide-angular';
import { toSignal } from '@angular/core/rxjs-interop';
import { TeamMember } from '../../../models/team-member.model';
import { TeamMemberFormComponent } from '../../../shared/components/team-member-form/team-member-form.component';
import { ConfirmModalComponent } from '../../../shared/components/confirm-modal/confirm-modal.component';
import { ToastService } from '../../../core/services/toast/toast.service';

@Component({
  selector: 'app-admin-team',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    TeamMemberFormComponent,
    ConfirmModalComponent,
  ],
  templateUrl: './admin-team.component.html',
  styleUrl: './admin-team.component.scss',
})
export class AdminTeamComponent implements OnInit {
  private store = inject(Store<AppState>);
  private toast = inject(ToastService);

  // ---------------- Signals ----------------
  searchTerm = signal('');
  activeTab = signal<'all' | 'active' | 'inactive'>('all');
  showForm = signal(false);
  selectedMember = signal<TeamMember | null>(null);
  selectedIds = signal<Set<number>>(new Set());

  // ---------------- ViewChild ----------------
  @ViewChild('confirmModal') confirmModal!: ConfirmModalComponent;

  // holds either a single ID or multiple IDs for deletion
  private membersToDelete: number[] = [];

  // ---------------- Data Streams ----------------
  allMembers = toSignal(this.store.select(selectAllTeamMembers), {
    initialValue: [],
  });

  meta$ = this.store.select(selectTeamMembersMeta);
  loading$ = this.store.select(selectTeamMembersLoading);
  error$ = this.store.select(selectTeamMembersError);

  pages$ = this.meta$.pipe(
    map((meta) =>
      meta ? Array.from({ length: meta.last_page }, (_, i) => i + 1) : []
    )
  );

  // ---------------- Icons ----------------
  readonly icon = EllipsisVertical;
  readonly plus = Plus;
  readonly upload = CloudUpload;
  readonly search = Search;
  readonly trash = Trash2;

  // ---------------- Lifecycle ----------------
  ngOnInit(): void {
    this.store.dispatch(TeamMembersActions.loadTeamMembers({ page: 1 }));
  }

  // ---------------- Filtering ----------------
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

  // ---------------- Selection ----------------
  isSelected = (id: number) => this.selectedIds().has(id);

  toggleSelect(id: number) {
    const current = new Set(this.selectedIds());
    current.has(id) ? current.delete(id) : current.add(id);
    this.selectedIds.set(current);
  }

  toggleSelectAll(members: any[]) {
    if (this.selectedIds().size === members.length) {
      this.selectedIds.set(new Set());
    } else {
      this.selectedIds.set(new Set(members.map((m) => m.id)));
    }
  }

  // ---------------- CRUD ----------------
  openForm() {
    this.showForm.set(true);
  }

  onEdit(member: TeamMember) {
    this.selectedMember.set(member);
    this.showForm.set(true);
  }

  handleFormSaved() {
    this.showForm.set(false);
    this.selectedMember.set(null);
    this.refreshList();
  }

  clearSelection() {
    this.selectedMember.set(null);
  }

  // ✅ Single Delete → open modal
  onDelete(id: number) {
    this.membersToDelete = [id];
    this.confirmModal.open();
  }

  // ✅ Bulk Delete → open modal
  onBulkDelete() {
    const ids = Array.from(this.selectedIds());
    if (ids.length === 0) return;
    this.membersToDelete = ids;
    this.confirmModal.open();
  }

  // ✅ Modal confirmation callback
  confirmDelete() {
    if (this.membersToDelete.length > 0) {
      this.membersToDelete.forEach((id) =>
        this.store.dispatch(TeamMembersActions.deleteTeamMember({ id }))
      );
      // Clear selected IDs that were deleted
      this.selectedIds.set(
        new Set(
          [...this.selectedIds()].filter(
            (x) => !this.membersToDelete.includes(x)
          )
        )
      );

      this.membersToDelete = [];
      setTimeout(() => this.refreshList(), 500);
    }
  }

  changePage(page: number) {
    this.store.dispatch(TeamMembersActions.loadTeamMembers({ page }));
  }

  refreshList() {
    this.meta$.pipe(take(1)).subscribe((meta) => {
      if (meta) {
        this.store.dispatch(
          TeamMembersActions.loadTeamMembers({ page: meta.page })
        );
      }
    });
  }
}
