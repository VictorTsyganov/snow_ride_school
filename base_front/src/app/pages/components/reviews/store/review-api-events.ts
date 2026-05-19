import { GetReviewRequestInterface, ReviewCreateRequestInterface, ReviewInterface, ReviewUpdateRequestInterface } from '@models/review'
import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'

export const loadReviewById = event('[Reviews] Load Review by ID', type<GetReviewRequestInterface>())
export const loadReviewByIdSuccess = event('[Reviews] Load Review by ID Success', type<ReviewInterface>())
export const loadReviewByIdFailure = event('[Reviews] Load Review by ID Failure', type<any>())

export const createReview = event('[Reviews] Create Review', type<ReviewCreateRequestInterface>())
export const createReviewSuccess = event('[Reviews] Create Review Success', type<ReviewInterface>())
export const createReviewFailure = event('[Reviews] Create Review Failure', type<any>())

export const updateReview = event('[Reviews] Update Review', type<ReviewUpdateRequestInterface>(),)
export const updateReviewSuccess = event('[Reviews] Update Review Success', type<ReviewInterface>())
export const updateReviewFailure = event('[Reviews] Update Review Failure', type<any>())

export const deleteReview = event('[Reviews] Delete Review', type<GetReviewRequestInterface>())
export const deleteReviewSuccess = event('[Reviews] Delete Review Success')
export const deleteReviewFailure = event('[Reviews] Delete Review Failure', type<any>())