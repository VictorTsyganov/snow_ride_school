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
import { DrawerModule } from 'primeng/drawer';
import { TranslateModule } from '@ngx-translate/core';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup } from '@angular/forms';
import { loadMyProject } from './store/project-api-events';
import { ProjectState } from './store/project-state';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    ButtonModule,
    RouterModule,
    TooltipModule,
    CommonModule,
    GalleriaModule,
    ConfirmDialog,
    DrawerModule,
    TranslateModule,
    SelectModule,
    InputTextModule
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  @ViewChild(ConfirmDialog) confirmDialog!: ConfirmDialog

  visibleSidebar: boolean = false
  roles = [
      { name: 'Rider', ru_name: 'Райдер', code: 'rider' },
      { name: 'Instructor', ru_name: 'Инструктор', code: 'instructor' }
  ]
  
  public projectsState = inject(ProjectsState)
  public projectState = inject(ProjectState)
  readonly dispatcher = inject(Dispatcher)
  public configService = inject(ConfigService)
  private projectsService = inject(ProjectsService)
  private router = inject(Router)
  private formBuilder = inject(FormBuilder)

  signUpForm: FormGroup = this.formBuilder.group({
      first_name: [''],
      last_name: [''],
      role: [''],
  })

  constructor() {
    if(this.authService.isAuthenticated()) {
      this.dispatcher.dispatch(loadMyProject())
    }
    this.dispatcher.dispatch(loadProjects())
  }

  public authService = inject(AuthService)
  public layoutService = inject(LayoutService)

  showDelConfirmDialog(project: ProjectInterface) {
    this.confirmDialog.confirmDelete(project)
  }

  editProject(id: number) {
    this.router.navigate([`/post-create/${id}/`]).then(r => r)
  }

  deleteProject(project: ProjectInterface): void {
    this.projectsService.delProject(project.id).subscribe((data) => {
      this.dispatcher.dispatch(loadProjects())
    })
  }

  shouldSwap(index: number): boolean {
    return !!(index % 2 === 0)
  }

  showMyposts(): void {
    console.log('show my posts')
    this.visibleSidebar = false
  }

  showAllPosts(): void {
    console.log('show all posts')
    this.visibleSidebar = false
  }

  filterPosts(): void {
    console.log('filter posts')
    this.visibleSidebar = false
  }

}
