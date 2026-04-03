import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ConfigService } from './config.service';
import {apiEndpoint} from "@models/constants/constants";
import { ProjectInterface } from '@models/project';
import { ErrorService } from './error.service';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {

  private http = inject(HttpClient)
  private configService = inject(ConfigService)
  private errorService = inject(ErrorService)
  apiEndpoint!: any

  constructor() {
    this.apiEndpoint = apiEndpoint
  }

  getProjects(): Observable<ProjectInterface[]> {
    return this.http.get<ProjectInterface[]>(this.configService.setBackendEndpoint(
      apiEndpoint.ProjectsEndpoints.projects
    ))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  getProject(id: number | null): Observable<ProjectInterface> {
    return this.http.get<ProjectInterface>(this.configService.setBackendEndpoint(
      `${apiEndpoint.ProjectsEndpoints.projects}${id}/`
    ))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  myProject(): Observable<ProjectInterface> {
    return this.http.get<ProjectInterface>(this.configService.setBackendEndpoint(
      `${apiEndpoint.ProjectsEndpoints.myProject}`
    ))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  createUpdateProject(data: FormData, id?: number | null): Observable<ProjectInterface> {
    if (id) {
      return this.http.patch<ProjectInterface>(this.configService.setBackendEndpoint(`${apiEndpoint.ProjectsEndpoints.projects}${id}/`), data)
      .pipe(
          catchError(this.errorHandler.bind(this))
        )
    }
    return this.http.post<ProjectInterface>(this.configService.setBackendEndpoint(apiEndpoint.ProjectsEndpoints.projects), data)
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  delProject(id: number): Observable<any> {
    return this.http.delete<any>(this.configService.setBackendEndpoint(`${apiEndpoint.ProjectsEndpoints.projects}${id}/`))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  private errorHandler(error: HttpErrorResponse) {
    this.errorService.handle(error)
    return throwError(() => error)
  }
  
}
