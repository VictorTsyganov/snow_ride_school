import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectInterface } from '@models/project';
import { ConfigService } from '@services/config.service';
import { ProjectsService } from '@services/projects.service';
import { GalleriaModule } from 'primeng/galleria';
import { LoadingService } from '../../../layout/service/loading.service';
import { ProjectState } from '../store/project-state';
import { Dispatcher } from '@ngrx/signals/events';
import { loadProjectById } from '../store/project-api-events';
import { Reviews } from "@pages/components/reviews/reviews";
import { Comments } from '@pages/components/comments/comments';

@Component({
  selector: 'app-project',
  imports: [
    CommonModule,
    GalleriaModule,
    Reviews,
    Comments
  ],
  templateUrl: './project.html',
  styleUrl: './project.scss',
})
export class Project implements OnInit, AfterViewInit {

  projectId: number | null = null
  project: WritableSignal<ProjectInterface> = signal({
    id: 0,
    title: '',
    description: '',
    images: [],
    show_contacts: false,
    bio: '',
    instructor_category: null,
    experience: 0,
    rating: null,
    region: null,
    riding_type: null,
    author: {
      id: 0,
      username: '',
      email: '',
      phone: '',
      first_name: '',
      last_name: '',
      ru_first_name: '',
      ru_last_name: '',
      role: '',
      existing_image: null,
      small_thumbnail: null,
      vertical_thumbnail: null,
      messangers: []
    }

  })
  indexesForGrid: number[] = [0, 3, 6, 9]
  activeIndex = 0
  displayCustom = false

  private route = inject(ActivatedRoute)
  private projectsService = inject(ProjectsService)
  public configService = inject(ConfigService)
  private loadingService = inject(LoadingService)
  public projectState = inject(ProjectState)
  readonly dispatcher = inject(Dispatcher)

  constructor() {
    if(this.projectId) {
      this.dispatcher.dispatch(loadProjectById(this.projectId))
    }
  }

  ngOnInit(): void {
    this.projectId = this.route.snapshot.paramMap.get('id') ? Number(this.route.snapshot.paramMap.get('id')) : null
    if (this.projectId) {
      this.getProjectById()
    }
  }

  ngAfterViewInit(): void {
    if(this.projectId){
      setTimeout(() => {
        let obj = document.getElementById('projectTitile')
        if (obj) {
          obj.scrollIntoView({
            behavior: 'smooth',
            block: 'end',
            inline: 'nearest'
          });
        }
      }, 1000) 
    }
  }

  getProjectById() {
    this.loadingService.setIsLoadingTrue()
    this.projectsService.getProject(this.projectId).subscribe((response) => {
      this.project.set(response)
      this.loadingService.setIsloadingFalse()
    })
  }

  checkIndex(index: number): boolean {
    return this.indexesForGrid.includes(index)
  }

  imageClick(index: number) {
    this.activeIndex = index;
    this.displayCustom = true;
  }

}
