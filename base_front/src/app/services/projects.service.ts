import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ConfigService } from './config.service';
import {apiEndpoint} from "@models/constants/constants";
import { CityInterface, GetProjectsRequestInterface, GetProjectsResponseInterface, ProjectInterface } from '@models/project';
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

  getProjects(getParams: GetProjectsRequestInterface): Observable<GetProjectsResponseInterface> {
    let params = new HttpParams()
    if (getParams?.author_first_name) params = params.set('author_first_name', getParams.author_first_name)
    if (getParams?.author_last_name) params = params.set('author_last_name', getParams.author_last_name)
    if (getParams?.author_role) params = params.set('author_role', getParams.author_role)
    if (getParams?.region) params = params.set('region', getParams.region)
    if (getParams?.riding_type) params = params.set('riding_type', getParams.riding_type)
    return this.http.get<GetProjectsResponseInterface>(this.configService.setBackendEndpoint(
      apiEndpoint.ProjectsEndpoints.projects
    ), { params })
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  getProjectsNextPage(url: string): Observable<GetProjectsResponseInterface> {
    return this.http.get<GetProjectsResponseInterface>(url)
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

  getCityes(): Observable<CityInterface[]> {
    return this.http.get<CityInterface[]>('/russian-cities.json')
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  private errorHandler(error: HttpErrorResponse) {
    this.errorService.handle(error)
    return throwError(() => error)
  }
  
}
