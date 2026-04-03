import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'posts',
    renderMode: RenderMode.Client,
  },
  {
    path: 'contacts',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'vacancies',
    renderMode: RenderMode.Client,
  },
  {
    path: 'partners',
    renderMode: RenderMode.Client,
  },
  {
    path: 'auth',
    renderMode: RenderMode.Client,
  },
  {
    path: 'auth/login',
    renderMode: RenderMode.Client,
  },
  {
    path: 'auth/sign-up',
    renderMode: RenderMode.Client,
  },
  {
    path: 'post-create',
    renderMode: RenderMode.Client,
  },
  {
    path: 'post-create/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: 'project-details/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: 'owner-update',
    renderMode: RenderMode.Client,
  },
  {
    path: 'change-password',
    renderMode: RenderMode.Client,
  },
  {
    path: 'reset-password-confirm/:uid/:token',
    renderMode: RenderMode.Client,
  },
  {
    path: 'notfound',
    renderMode: RenderMode.Client,
  },
  {
    path: '**',
    renderMode: RenderMode.Client,
  }
];
