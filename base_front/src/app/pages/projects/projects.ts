import { Component, inject, ViewChild } from '@angular/core';
import { AuthService } from '@services/auth.service';
import { ButtonModule } from 'primeng/button';
import { LayoutService } from '../../layout/service/layout.service';
import { Router, RouterModule } from '@angular/router';
import { TooltipModule } from 'primeng/tooltip';
import { ProjectsState } from './store/projects-state';
import { Dispatcher } from '@ngrx/signals/events';
import { loadProjects } from './store/projects-api-events';
import { CommonModule } from '@angular/common';
import { GalleriaModule } from 'primeng/galleria';
import { ConfigService } from '@services/config.service';
import { ProjectsService } from '@services/projects.service';
import { ConfirmDialog } from '@pages/components/dialogs/confirm-dialog/confirm-dialog';
import { ProjectInterface } from '@models/project';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ButtonModule, RouterModule, TooltipModule, CommonModule, GalleriaModule, ConfirmDialog],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  @ViewChild(ConfirmDialog) confirmDialog!: ConfirmDialog

  public projectsState = inject(ProjectsState)
  readonly dispatcher = inject(Dispatcher)
  public configService = inject(ConfigService)
  private projectsService = inject(ProjectsService)
  private router = inject(Router)

  constructor() {
    this.dispatcher.dispatch(loadProjects())
  }

  public authService = inject(AuthService)
  public layoutService = inject(LayoutService)

  showDelConfirmDialog(project: ProjectInterface) {
    this.confirmDialog.confirmDelete(project)
  }

  editProject(id: number) {
    this.router.navigate([`/project-create/${id}/`]).then(r => r)
  }

  deleteProject(project: ProjectInterface): void {
    this.projectsService.delProject(project.id).subscribe((data) => {
      this.dispatcher.dispatch(loadProjects())
    })
  }

  shouldSwap(index: number): boolean {
    return !!(index % 2 === 0)
  }

}
