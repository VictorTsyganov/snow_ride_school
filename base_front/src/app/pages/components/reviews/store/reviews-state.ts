import { signalStore, withState } from "@ngrx/signals";
import { Events, on, withEffects, withReducer } from "@ngrx/signals/events";
import { inject } from "@angular/core";
import { catchError, map, mergeMap, of } from "rxjs";
import { ReviewsStateInterface } from "@models/review";
import { loadReviews, loadReviewsFailure, loadReviewsNextPage, loadReviewsNextPageFailure, loadReviewsNextPageSuccess, loadReviewsSuccess } from "./reviews-api-events";
import { ReviewService } from "@services/review-service";

export const initialReviewsState: ReviewsStateInterface = {
    reviews: [],
    isLoading: false,
    errors: null,
    count: null,
    next: null,
    previous: null
}

export const ReviewsState = signalStore(
    { providedIn: 'root' },
    withState(initialReviewsState),
    withReducer(
        on(loadReviews, () => ({
            isLoading: true,
        })),
        on(loadReviewsSuccess, 
            ({payload: reviews}) => ({reviews: reviews.results, isLoading: false, count: reviews.count, next: reviews.next, previous: reviews.previous})
        ),
        on(loadReviewsFailure, (errors) => ({
            isLoading: false,
            errors
        })),
        on(loadReviewsNextPage, () => ({
            isLoading: true,
        })),
        on(loadReviewsNextPageSuccess, 
            (state, reviews) => ({
                ...state,
                reviews: [...reviews.reviews, ...state.payload.results],
                isLoading: false,
                count: state.payload.count,
                next: state.payload.next,
                previous: state.payload.previous
            })
        ),
        on(loadReviewsNextPageFailure, (errors) => ({
            isLoading: false,
            errors
        }))
    ),
    withEffects(
        (   
            store,
            events = inject(Events),
            reviewService = inject(ReviewService)
        ) => ({
            loadReviews$: events
                .on(loadReviews)
                .pipe(
                    mergeMap((payload) => 
                    reviewService.getReviews(payload.payload).pipe(
                        map(reviews => loadReviewsSuccess(reviews)),
                        catchError(errors => of(loadReviewsFailure(errors)))
                    ))
                ),
            loadReviewsNextPage$: events
                .on(loadReviewsNextPage)
                .pipe(
                    mergeMap((payload) => 
                    reviewService.getReviewsNextPage(payload.payload).pipe(
                        map(reviews => loadReviewsNextPageSuccess(reviews)),
                        catchError(errors => of(loadReviewsNextPageFailure(errors)))
                    ))
                )
        })    
    )
)