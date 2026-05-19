import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ConfigService } from './config.service';
import { ErrorService } from './error.service';
import { catchError, Observable, throwError } from 'rxjs';
import { GetReviewRequestInterface, GetReviewsRequestInterface, GetReviewsResponseInterface, ReviewCreateUpdateInterface, ReviewInterface } from '@models/review';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  
  private http = inject(HttpClient)
  private configService = inject(ConfigService)
  private errorService = inject(ErrorService)
  apiEndpoint!: any

  constructor() {
    this.apiEndpoint = this.apiEndpoint
  }

  getReviews(params: GetReviewsRequestInterface): Observable<GetReviewsResponseInterface> {
    return this.http.get<GetReviewsResponseInterface>(this.configService.setBackendEndpoint(
      `api/projects/${params.project_id}/reviews/`
    ))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  getReviewsNextPage(url: string): Observable<GetReviewsResponseInterface> {
    return this.http.get<GetReviewsResponseInterface>(url)
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  getReview(params: GetReviewRequestInterface): Observable<ReviewInterface> {
    return this.http.get<ReviewInterface>(this.configService.setBackendEndpoint(
      `api/projects/${params.project_id}/reviews/${params.review_id}/`
    ))
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }
  
  createUpdateReview(data: ReviewCreateUpdateInterface, params: GetReviewsRequestInterface, review_id?: number ): Observable<ReviewInterface> {
    if (review_id) {
      return this.http.patch<ReviewInterface>(this.configService.setBackendEndpoint(
        `api/projects/${params.project_id}/reviews/${review_id}/`
      ), data)
      .pipe(
          catchError(this.errorHandler.bind(this))
        )
    }
    return this.http.post<ReviewInterface>(this.configService.setBackendEndpoint(
      `api/projects/${params.project_id}/reviews/${review_id}/`
    ), data)
    .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  delReview(params: GetReviewRequestInterface): Observable<any> {
    return this.http.delete<any>(this.configService.setBackendEndpoint(
      `api/projects/${params.project_id}/reviews/${params.review_id}/`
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
