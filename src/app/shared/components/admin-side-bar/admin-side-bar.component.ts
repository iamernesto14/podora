import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../../store/auth/auth.actions'; // adjust path

import {
  LayoutDashboard,
  Compass,
  TrendingUp,
  ChartNoAxesColumnIncreasing,
  Music,
  Music2,
  Mic,
  Bookmark,
  CirclePlus,
  Upload,
  User,
  Settings,
  Power,
  
} from 'lucide-angular';

@Component({
  selector: 'app-admin-side-bar',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './admin-side-bar.component.html',
  styleUrl: './admin-side-bar.component.scss',
})
export class AdminSideBarComponent {
  constructor(private store: Store) {}

  menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', route: '/admin/dashboard' },
    { icon: Compass, label: 'Playlist', route: '/admin/playlist' },
    { icon: TrendingUp, label: 'Confessions', route: '/admin/confessions' },
    { icon: ChartNoAxesColumnIncreasing, label: 'Teams', route: '/admin/team' },
  ];

  libraryItems = [
    { icon: Music, label: 'Playlist', route: '/admin/playlist' },
    { icon: Music2, label: 'Genre', route: '/admin/playlist' },
    { icon: Mic, label: 'Recordings', route: '/admin/playlist' },
    { icon: Bookmark, label: 'Bookmarks', route: '/bookmarks' },
  ];

  customizeItems = [
    { icon: CirclePlus, label: 'New Playlist', route: '/new-playlist' },
    { icon: Upload, label: 'Import Playlist', route: '/import-playlist' },
    { icon: User, label: 'Account', route: '/account' },
    { icon: Settings, label: 'Settings', route: '/settings' },
  ];

  generalItems = [
    { icon: Power, label: 'Logout', action: 'logout' },
  ]

  onMenuClick(item: any) {
    console.log('Navigating to:', item.route);
  }

  onLogout() {
    // Dispatch logout to NgRx
    this.store.dispatch(AuthActions.logout());
  }
}
