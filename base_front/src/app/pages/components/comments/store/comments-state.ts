import { signalStore, withState } from "@ngrx/signals";
import { Events, on, withEffects, withReducer } from "@ngrx/signals/events";
import { inject } from "@angular/core";
import { catchError, map, mergeMap, of } from "rxjs";
import { CommentsStateInterface } from "@models/comment";
import { loadComments, loadCommentsFailure, loadCommentsNextPage, loadCommentsNextPageFailure, loadCommentsNextPageSuccess, loadCommentsSuccess } from "./comments-api-events";
import { CommentService } from "@services/comment-service";

export const initialCommentsState: CommentsStateInterface = {
    comments: [],
    isLoading: false,
    errors: null,
    count: null,
    next: null,
    previous: null
}

export const CommentsState = signalStore(
    { providedIn: 'root' },
    withState(initialCommentsState),
    withReducer(
        on(loadComments, () => ({
            isLoading: true,
        })),
        on(loadCommentsSuccess, 
            ({payload: comments}) => ({comments: comments.results, isLoading: false, count: comments.count, next: comments.next, previous: comments.previous})
        ),
        on(loadCommentsFailure, (errors) => ({
            isLoading: false,
            errors
        })),
        on(loadCommentsNextPage, () => ({
            isLoading: true,
        })),
        on(loadCommentsNextPageSuccess, 
            (state, comments) => ({
                ...state,
                comments: [...comments.comments, ...state.payload.results],
                isLoading: false,
                count: state.payload.count,
                next: state.payload.next,
                previous: state.payload.previous
            })
        ),
        on(loadCommentsNextPageFailure, (errors) => ({
            isLoading: false,
            errors
        }))
    ),
    withEffects(
        (   
            store,
            events = inject(Events),
            commentService = inject(CommentService)
        ) => ({
            loadComments$: events
                .on(loadComments)
                .pipe(
                    mergeMap((payload) => 
                    commentService.getComments(payload.payload).pipe(
                        map(comments => loadCommentsSuccess(comments)),
                        catchError(errors => of(loadCommentsFailure(errors)))
                    ))
                ),
            loadCommentsNextPage$: events
                .on(loadCommentsNextPage)
                .pipe(
                    mergeMap((payload) => 
                    commentService.getCommentsNextPage(payload.payload).pipe(
                        map(comments => loadCommentsNextPageSuccess(comments)),
                        catchError(errors => of(loadCommentsNextPageFailure(errors)))
                    ))
                )
        })    
    )
)