import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectInterface } from '@models/project';
import { ConfigService } from '@services/config.service';
import { ProjectsService } from '@services/projects.service';
import { GalleriaModule } from 'primeng/galleria';
import { LoadingService } from '../../../layout/service/loading.service';

@Component({
  selector: 'app-project',
  imports: [CommonModule, GalleriaModule],
  templateUrl: './project.html',
  styleUrl: './project.scss',
})
export class Project implements OnInit {

  projectId: number | null = null
  project: WritableSignal<ProjectInterface> = signal({
    id: 0,
    title: '',
    description: '',
    images: []
  })
  indexesForGrid: number[] = [0, 3, 6, 9]
  activeIndex = 0
  displayCustom = false

  private route = inject(ActivatedRoute)
  private projectsService = inject(ProjectsService)
  public configService = inject(ConfigService)
  private loadingService = inject(LoadingService)

  ngOnInit(): void {
    this.projectId = this.route.snapshot.paramMap.get('id') ? Number(this.route.snapshot.paramMap.get('id')) : null
    if (this.projectId) {
      this.getProjectById()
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
