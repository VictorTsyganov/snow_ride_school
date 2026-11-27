import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { Events, on, withEffects, withReducer } from "@ngrx/signals/events";
import { inject } from "@angular/core";
import { catchError, map, mergeMap, of } from "rxjs";
import { ReviewInterface, ReviewStateInterface } from "@models/review";
import { createReview, createReviewFailure, createReviewSuccess, deleteReview, deleteReviewFailure, deleteReviewSuccess, loadReviewById, loadReviewByIdFailure, loadReviewByIdSuccess, updateReview, updateReviewFailure, updateReviewSuccess } from "./review-api-events";
import { ReviewService } from "@services/review-service";

export const initialReviewState: ReviewStateInterface = {
    review: {
        id: 0,
        text: "",
        author: {
            username: "",
            first_name: "",
            last_name: "",
            role: "",
            id: null
        },
        pub_date: null,
        score: 0,
        project: 0
    },
    isLoading: false,
    successUpdate: false,
    successDelete: false,
    errors: null,
    isLoadedReview: false
}

export const ReviewState = signalStore(
    { providedIn: 'root' },
    withState(initialReviewState),
    withMethods((store) => ({
        reset() {
            patchState(store, initialReviewState);
        },
        isInitialReviewState(review: ReviewInterface): boolean {
            return review === initialReviewState.review || review === null;
        },
        reviewUpdated() {
            patchState(store, { successUpdate: false });
        }
    })),
    withReducer(
        on(loadReviewById, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false,
            isLoadedReview: false
        })),
        on(loadReviewByIdSuccess, 
            ({payload: review}) => ({
                review,
                isLoading: false,
                successUpdate: false,
                successDelete: false,
                isLoadedReview: true
            })
        ),
        on(loadReviewByIdFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            isLoadedReview: false,
            errors
        })),
        on( createReview, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( createReviewSuccess, 
            ({payload: review}) => ({
                review,
                isLoading: false,
                successUpdate: true,
                successDelete: false
            })
        ),
        on( createReviewFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( updateReview, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( updateReviewSuccess, 
            ({payload: review}) => ({
                review,
                isLoading: false,
                successUpdate: true,
                successDelete: false
            })
        ),
        on( updateReviewFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( deleteReview, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( deleteReviewSuccess, () => ({
            isLoading: false,
            successUpdate: false,
            successDelete: true
        })
        ),
        on( deleteReviewFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        }))
    ),
    withEffects(
        (   
            store,
            events = inject(Events),
            reviewService = inject(ReviewService)
        ) => ({
            loadReview$: events
                .on(loadReviewById)
                .pipe(
                    mergeMap((payload) => 
                    reviewService.getReview(payload.payload).pipe(
                        map(review => loadReviewByIdSuccess(review)),
                        catchError(errors => of(loadReviewByIdFailure(errors)))
                    ))
                ),
            createReview$: events
                .on(createReview)
                .pipe(
                    mergeMap((payload) => 
                    reviewService.createUpdateReview(payload.payload.data, payload.payload.params).pipe(
                        map(review => createReviewSuccess(review)),
                        catchError(errors => of(createReviewFailure(errors)))
                    ))
                ),
            updateReview$: events
                .on(updateReview)
                .pipe(
                    mergeMap((payload) => 
                    reviewService.createUpdateReview(payload.payload.data, payload.payload.params, payload.payload.review_id).pipe(
                        map(review => updateReviewSuccess(review)),
                        catchError(errors => of(updateReviewFailure(errors)))
                    ))
                ),
            deleteReview$: events
                .on(deleteReview)
                .pipe(
                    mergeMap((payload) => 
                    reviewService.delReview(payload.payload).pipe(
                        map(() => deleteReviewSuccess()),
                        catchError(errors => of(deleteReviewFailure(errors)))
                    ))
                )

        })    
    )
)