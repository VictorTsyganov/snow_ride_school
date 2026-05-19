import { GetReviewsRequestInterface, GetReviewsResponseInterface } from '@models/review'
import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'

export const loadReviews = event('[Reviews] Load Reviews', type<GetReviewsRequestInterface>())
export const loadReviewsSuccess = event('[Reviews] Load Reviews Success', type<GetReviewsResponseInterface>())
export const loadReviewsFailure = event('[Reviews] Load Reviews Failure', type<any>())

export const loadReviewsNextPage = event('[Reviews] Load Reviews Next Page', type<string>())
export const loadReviewsNextPageSuccess = event('[Reviews] Load Reviews Next Page Success', type<GetReviewsResponseInterface>())
export const loadReviewsNextPageFailure = event('[Reviews] Load Reviews Next Page Failure', type<any>())