import { Component, inject } from '@angular/core';
import { ReviewsState } from './store/reviews-state';
import { Dispatcher } from '@ngrx/signals/events';
import { ActivatedRoute } from '@angular/router';
import { loadReviews, loadReviewsNextPage } from './store/reviews-api-events';
import { CommonModule } from '@angular/common';
import { loadReviewById } from './store/review-api-events';
import { GetReviewRequestInterface } from '@models/review';
import { ReviewState } from './store/review-state';

@Component({
  selector: 'app-reviews',
  imports: [
    CommonModule
  ],
  templateUrl: './reviews.html',
  styleUrl: './reviews.scss',
})
export class Reviews {

  projectId: number | null = null
  showTheEnd: boolean = false

  public reviewsState = inject(ReviewsState)
  public reviewState = inject(ReviewState)
  readonly dispatcher = inject(Dispatcher)
  private route = inject(ActivatedRoute)

  constructor() {
    this.projectId = this.route.snapshot.paramMap.get('id') ? Number(this.route.snapshot.paramMap.get('id')) : null
    if (this.projectId) {
      this.dispatcher.dispatch(loadReviews({project_id: this.projectId}))
    }
  }

  onBTNclick(){
    let nextPageUrl = this.reviewsState.next()
    if (nextPageUrl) {
      this.dispatcher.dispatch(loadReviewsNextPage(nextPageUrl))
    } else {
      this.showTheEnd = true
    }
  }
  onBTNclickGetReview(id: number){
    if (this.projectId) {
      let params: GetReviewRequestInterface = {
        review_id: id,
        project_id: this.projectId
      }
      this.dispatcher.dispatch(loadReviewById(params))
    }
  }
}
