import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  //
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/authentication/login/login.component').then(
        (m) => m.LoginComponent
      ),
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./pages/authentication/sign-up/sign-up.component').then(
        (m) => m.SignUpComponent
      ),
  },
  {
    path: 'playlist',
    loadComponent: () =>
      import('./pages/public/playlist/playlist.component').then(
        (m) => m.PlaylistComponent
      ),
  },
  {
    path: 'episode',
    loadComponent: () =>
      import('./pages/public/episode/episode.component').then(
        (m) => m.EpisodeComponent
      ),
  },
  {
    path: 'confession',
    loadComponent: () =>
      import('./pages/public/confession/confession.component').then(
        (m) => m.ConfessionComponent
      ),
  },

  // Admin routes
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin-layout/admin-layout.component').then(
        (m) => m.AdminLayoutComponent
      ),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import(
            './pages/admin/admin-dashboard/admin-dashboard.component'
          ).then((m) => m.AdminDashboardComponent),
      },
      {
        path: 'team',

        loadComponent: () =>
          import('./pages/admin/admin-team/admin-team.component').then(
            (m) => m.AdminTeamComponent
          ),
      },
      {
        path: 'playlist',

        loadComponent: () =>
          import('./pages/admin/admin-playlist/admin-playlist.component').then(
            (m) => m.AdminPlaylistComponent
          ),
      },
      {
        path: 'confessions',

        loadComponent: () =>
          import(
            './pages/admin/admin-confession/admin-confession.component'
          ).then((m) => m.AdminConfessionComponent),
      },
    ],
  },

  // Wildcard route for a 404 page
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then(
        (m) => m.NotFoundComponent
      ),
  },
];
