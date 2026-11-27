import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ConfigService } from './config.service';
import { ErrorService } from './error.service';
import { apiEndpoint } from '@models/constants/constants';
import { catchError, Observable, throwError } from 'rxjs';
import { CommentCreateUpdateInterface, CommentInterface, GetCommentRequestInterface, GetCommentsRequestInterface, GetCommentsResponseInterface } from '@models/comment';

@Injectable({
  providedIn: 'root',
})
export class CommentService {

  private http = inject(HttpClient)
  private configService = inject(ConfigService)
  private errorService = inject(ErrorService)
  apiEndpoint!: any

  constructor() {
    this.apiEndpoint = apiEndpoint
  }

  getComments(params: GetCommentsRequestInterface): Observable<GetCommentsResponseInterface> {
    return this.http.get<GetCommentsResponseInterface>(this.configService.setBackendEndpoint(
      `api/projects/${params.project_id}/reviews/${params.review_id}/comments/`
    ))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  getCommentsNextPage(url: string): Observable<GetCommentsResponseInterface> {
    return this.http.get<GetCommentsResponseInterface>(url)
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  getComment(params: GetCommentRequestInterface): Observable<CommentInterface> {
    return this.http.get<CommentInterface>(this.configService.setBackendEndpoint(
      `api/projects/${params.project_id}/reviews/${params.review_id}/comments/${params.comment_id}/`
    ))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }
  
  createUpdateComment(data: CommentCreateUpdateInterface, params: GetCommentsRequestInterface, comment_id?: number ): Observable<CommentInterface> {
    if (comment_id) {
      return this.http.patch<CommentInterface>(this.configService.setBackendEndpoint(
        `api/projects/${params.project_id}/reviews/${params.review_id}/comments/${comment_id}/`
      ), data)
      .pipe(
          catchError(this.errorHandler.bind(this))
        )
    }
    return this.http.post<CommentInterface>(this.configService.setBackendEndpoint(
      `api/projects/${params.project_id}/reviews/${params.review_id}/comments/`
    ), data)
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }
  
  delComment(params: GetCommentRequestInterface): Observable<any> {
    return this.http.delete<any>(this.configService.setBackendEndpoint(
      `api/projects/${params.project_id}/reviews/${params.review_id}/comments/${params.comment_id}/`
    ))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  private errorHandler(error: HttpErrorResponse) {
    this.errorService.handle(error)
    return throwError(() => error)
  }
}
