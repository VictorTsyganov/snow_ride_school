import { Component, inject, ViewChild } from '@angular/core';
import { AuthService } from '@services/auth.service';
import { ButtonModule } from 'primeng/button';
import { LayoutService } from '../../layout/service/layout.service';
import { Router, RouterModule } from '@angular/router';
import { TooltipModule } from 'primeng/tooltip';
import { ProjectsState } from './store/projects-state';
import { Dispatcher } from '@ngrx/signals/events';
import { loadProjects, loadProjectsNextPage } from './store/projects-api-events';
import { CommonModule } from '@angular/common';
import { GalleriaModule } from 'primeng/galleria';
import { ConfigService } from '@services/config.service';
import { ProjectsService } from '@services/projects.service';
import { ConfirmDialog } from '@pages/components/dialogs/confirm-dialog/confirm-dialog';
import { ProjectInterface, ProjectsStateInterface } from '@models/project';
import { DrawerModule } from 'primeng/drawer';
import { TranslateModule } from '@ngx-translate/core';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { loadMyProject } from './store/project-api-events';
import { ProjectState } from './store/project-state';
import { InfiniteScrollDirective } from '../../directives/infinite-scroll';
import { ImageModule } from 'primeng/image';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    RouterModule,
    TooltipModule,
    CommonModule,
    GalleriaModule,
    ConfirmDialog,
    DrawerModule,
    TranslateModule,
    SelectModule,
    InputTextModule,
    InfiniteScrollDirective,
    ImageModule
],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  @ViewChild(ConfirmDialog) confirmDialog!: ConfirmDialog

  visibleSidebar: boolean = false
  showTheEnd: boolean = false
  showMyPost: boolean = false
  filteredPosts: boolean = false
  roles = [
      { name: 'All', ru_name: 'Все', code: '' },
      { name: 'Rider', ru_name: 'Райдер', code: 'rider' },
      { name: 'Instructor', ru_name: 'Инструктор', code: 'instructor' }
  ]
  riding_types = [
      { name: 'All', ru_name: 'Все', code: '' },
      { name: 'Snowboarder', ru_name: 'Сноубордист', code: 'snowboarder' },
      { name: 'Skier', ru_name: 'Лыжник', code: 'skier' },
      { name: 'Both', ru_name: 'Оба варианта', code: 'both' }
  ]
  
  public projectsState = inject(ProjectsState)
  public projectState = inject(ProjectState)
  readonly dispatcher = inject(Dispatcher)
  public configService = inject(ConfigService)
  private projectsService = inject(ProjectsService)
  private router = inject(Router)
  private formBuilder = inject(FormBuilder)
  public authService = inject(AuthService)
  public layoutService = inject(LayoutService)

  filterForm: FormGroup = this.formBuilder.group({
      author_first_name: [''],
      author_last_name: [''],
      author_role: [''],
      riding_type: [''],
      region: ['']
  })

  constructor() {
    if(this.authService.isAuthenticated()) {
      this.dispatcher.dispatch(loadMyProject())
    }
    this.dispatcher.dispatch(loadProjects({}))
  }

  showDelConfirmDialog(project: ProjectInterface) {
    this.confirmDialog.confirmDelete(project)
  }

  editProject(id: number) {
    this.router.navigate([`/post-create/${id}/`]).then(r => r)
  }

  deleteProject(project: ProjectInterface): void {
    this.projectsService.delProject(project.id).subscribe((data) => {
      this.dispatcher.dispatch(loadProjects({}))
    })
  }

  shouldSwap(index: number): boolean {
    if(this.layoutService.isMobile()) {
      return true
    } else {
      return !!(index % 2 === 0)
    }
  }

  showMyposts(): void {
    this.showTheEnd = false
    if (this.showMyPost) {
      this.showMyPost = false
      this.dispatcher.dispatch(loadProjects({}))
    } else {
      this.showMyPost = true
      let myProjectState: ProjectsStateInterface = {
        count: null,
        next: null,
        previous: null,
        projects: [this.projectState.project()],
        isLoading: false,
        errors: undefined
      }
      this.projectsState.setMyProject(myProjectState)
    }
    this.visibleSidebar = false
    this.filteredPosts = false
  }

  showAllPosts(): void {
    this.showTheEnd = false
    this.dispatcher.dispatch(loadProjects({}))
    this.filterForm.reset()
    this.visibleSidebar = false
    this.filteredPosts = false
    this.showMyPost = false
  }

  filterPosts(): void {
    this.showTheEnd = false
    this.dispatcher.dispatch(loadProjects(this.filterForm.getRawValue()))
    this.visibleSidebar = false
    this.filteredPosts = true
    this.showMyPost = false
  }

  nextPage(): void {
    let nextPageUrl = this.projectsState.next()
    if (nextPageUrl) {
      this.dispatcher.dispatch(loadProjectsNextPage(nextPageUrl))
    } else {
      this.showTheEnd = true
    }
  }

  getProjectAuthorImage(project: ProjectInterface): string {
    if (project.author.vertical_thumbnail) {
      return this.configService.setBackendEndpoint(project.author.vertical_thumbnail)
    } else if (project.riding_type === 'skier') {
      return 'ski.ico'
    } else {
      return 'snowboard.ico'
    }
  }

}
