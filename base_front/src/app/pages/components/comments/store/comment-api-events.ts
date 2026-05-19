import { CommentInterface, CommentCreateRequestInterface, GetCommentRequestInterface, CommentUpdateRequestInterface } from '@models/comment'
import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'

export const loadCommentById = event('[Comments] Load Comment by ID', type<GetCommentRequestInterface>())
export const loadCommentByIdSuccess = event('[Comments] Load Comment by ID Success', type<CommentInterface>())
export const loadCommentByIdFailure = event('[Comments] Load Comment by ID Failure', type<any>())

export const createComment = event('[Comments] Create Comment', type<CommentCreateRequestInterface>())
export const createCommentSuccess = event('[Comments] Create Comment Success', type<CommentInterface>())
export const createCommentFailure = event('[Comments] Create Comment Failure', type<any>())

export const updateComment = event('[Comments] Update Comment', type<CommentUpdateRequestInterface>(),)
export const updateCommentSuccess = event('[Comments] Update Comment Success', type<CommentInterface>())
export const updateCommentFailure = event('[Comments] Update Comment Failure', type<any>())

export const deleteComment = event('[Comments] Delete Comment', type<GetCommentRequestInterface>())
export const deleteCommentSuccess = event('[Comments] Delete Comment Success')
export const deleteCommentFailure = event('[Comments] Delete Comment Failure', type<any>())