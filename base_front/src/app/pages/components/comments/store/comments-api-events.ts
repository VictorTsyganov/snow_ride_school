import { GetCommentsRequestInterface, GetCommentsResponseInterface } from '@models/comment'
import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'

export const loadComments = event('[Comments] Load Comments', type<GetCommentsRequestInterface>())
export const loadCommentsSuccess = event('[Comments] Load Comments Success', type<GetCommentsResponseInterface>())
export const loadCommentsFailure = event('[Comments] Load Comments Failure', type<any>())

export const loadCommentsNextPage = event('[Comments] Load Comments Next Page', type<string>())
export const loadCommentsNextPageSuccess = event('[Comments] Load Comments Next Page Success', type<GetCommentsResponseInterface>())
export const loadCommentsNextPageFailure = event('[Comments] Load Comments Next Page Failure', type<any>())