import { Routes } from '@angular/router';
import { AppLayout } from './layout/component/app.layout';
import { Main } from './pages/main/main';
import { Projects } from './pages/projects/projects';
import { Contacts } from './pages/contacts/contacts';
import { Vacancies } from './pages/vacancies/vacancies';
import { Partners } from './pages/partners/partners';
import { Notfound } from './pages/notfound/notfound';
import { AuthGuard } from '@services/guards/auth.guard';
import { ProjectCreate } from '@pages/auth/project-create';
import { Project } from '@pages/projects/project/project';
import { OwnerUpdate } from '@pages/auth/owner-update';
import { ChangePassword } from '@pages/auth/change-password';
import { ResetPasswordConfirm } from '@pages/auth/reset-password-confirm';

export const routes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            { path: '', component: Main },
            { path: 'projects', component: Projects },
            { path: 'contacts', component: Contacts },
            { path: 'project-details/:id', component: Project },
            { path: 'vacancies', component: Vacancies, canActivate: [AuthGuard] },
            { path: 'partners', component: Partners, canActivate: [AuthGuard] },
            { path: 'project-create', component: ProjectCreate, canActivate: [AuthGuard] },
            { path: 'project-create/:id', component: ProjectCreate, canActivate: [AuthGuard] },
            { path: 'owner-update', component: OwnerUpdate, canActivate: [AuthGuard] },
            { path: 'change-password', component: ChangePassword, canActivate: [AuthGuard] },
            { path: 'reset-password-confirm/:uid/:token', component: ResetPasswordConfirm},
            { path: 'auth', loadChildren: () => import('../app/pages/auth/auth.routes') },
        ]
    },
    
    { path: 'notfound', component: Notfound },
    { path: '**', redirectTo: '/notfound' }
];
