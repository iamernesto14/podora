import { Component, EventEmitter, inject, Input, Output, SimpleChanges } from '@angular/core';
import {
  SocialMediaLink,
  TeamMemberRequest,
} from '../../../models/team-member.model';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Plus, Trash2 } from 'lucide-angular';
import { Store } from '@ngrx/store';
import { TeamMembersActions } from '../../../store/team-members/team-members.actions';

@Component({
  selector: 'app-team-member-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './team-member-form.component.html',
  styleUrl: './team-member-form.component.scss',
})
export class TeamMemberFormComponent {
  private fb = inject(FormBuilder);
  private store = inject(Store);

  readonly plus = Plus;
  readonly trash = Trash2;
  @Output() saved = new EventEmitter<void>();
  @Input() member: any | null = null; // or use TeamMember type if you have it
  @Output() cancel = new EventEmitter<void>();

  form: FormGroup = this.fb.group({
    name: ['', Validators.required],
    role: ['', Validators.required],
    bio: [''],
    profile_image: [''],
    social_media_links: this.fb.array([]),
  });

  /*************  ✨ Windsurf Command ⭐  *************/
  /**
   * Returns the FormArray containing the social media links
   * @returns {FormArray}
   */
  /*******  a0379cc7-b98c-4339-b09d-d731517c8ffa  *******/
  get socialLinks(): FormArray {
    return this.form.get('social_media_links') as FormArray;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['member'] && this.member) {
      this.form.patchValue({
        name: this.member.name,
        role: this.member.role,
        bio: this.member.bio,
        profile_image: this.member.profile_image,
      });

      // Clear old links first
      this.socialLinks.clear();

      // Rebuild social links array if available
      if (this.member.social_media_links?.length) {
        this.member.social_media_links.forEach((link: any) => {
          this.socialLinks.push(
            this.fb.group({
              platform: [link.platform, Validators.required],
              url: [
                link.url,
                [Validators.required, Validators.pattern(/^https?:\/\//)],
              ],
            })
          );
        });
      }
    }
  }

  addSocialLink(): void {
    const linkGroup = this.fb.group({
      platform: this.fb.control('', Validators.required),
      url: this.fb.control('', [
        Validators.required,
        Validators.pattern(/^https?:\/\//),
      ]),
    });
    this.socialLinks.push(linkGroup);
  }

  removeSocialLink(index: number): void {
    this.socialLinks.removeAt(index);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const memberData: TeamMemberRequest = this.form.value as TeamMemberRequest;

    if (this.member) {
      // ✅ EDIT MODE
      this.store.dispatch(
        TeamMembersActions.updateTeamMember({
          id: this.member.id,
          member: memberData,
        })
      );
    } else {
      // ✅ CREATE MODE
      this.store.dispatch(
        TeamMembersActions.createTeamMember({ member: memberData })
      );
    }

    this.saved.emit();
    this.form.reset();
    this.socialLinks.clear();
  }

  onCancel(): void {
    this.form.reset();
    this.socialLinks.clear();
    this.cancel.emit();
  }
}
