import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'projects',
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
    path: 'auth/login',
    renderMode: RenderMode.Client,
  },
  {
    path: 'project-create',
    renderMode: RenderMode.Client,
  },
  {
    path: 'project-create/:id',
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
