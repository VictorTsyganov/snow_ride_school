import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { Events, on, withEffects, withReducer } from "@ngrx/signals/events";
import { inject } from "@angular/core";
import { catchError, map, mergeMap, of } from "rxjs";
import { CommentInterface, CommentStateInterface } from "@models/comment";
import { createComment, createCommentFailure, createCommentSuccess, deleteComment, deleteCommentFailure, deleteCommentSuccess, loadCommentById, loadCommentByIdFailure, loadCommentByIdSuccess, updateComment, updateCommentFailure, updateCommentSuccess } from "./comment-api-events";
import { CommentService } from "@services/comment-service";

export const initialCommentState: CommentStateInterface = {
    comment: {
        id: 0,
        text: "",
        author: {
            username: "",
            first_name: "",
            last_name: "",
            role: ""
        },
        pub_date: null,
        review: ""
    },
    isLoading: false,
    successUpdate: false,
    successDelete: false,
    errors: null,
    isLoadedComment: false
}

export const CommentState = signalStore(
    { providedIn: 'root' },
    withState(initialCommentState),
    withMethods((store) => ({
        reset() {
            patchState(store, initialCommentState);
        },
        isInitialCommentState(comment: CommentInterface): boolean {
            return comment === initialCommentState.comment || comment === null;
        },
        commentUpdated() {
            patchState(store, { successUpdate: false });
        }
    })),
    withReducer(
        on(loadCommentById, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false,
            isLoadedComment: false
        })),
        on(loadCommentByIdSuccess, 
            ({payload: comment}) => ({
                comment,
                isLoading: false, 
                successUpdate: false,
                successDelete: false,
                isLoadedComment: true
            })
        ),
        on(loadCommentByIdFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors,
            isLoadedComment: false
        })),
        on( createComment, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( createCommentSuccess, 
            ({payload: comment}) => ({
                comment,
                isLoading: false,
                successUpdate: true,
                successDelete: false
            })
        ),
        on( createCommentFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( updateComment, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( updateCommentSuccess, 
            ({payload: comment}) => ({
                comment,
                isLoading: false,
                successUpdate: true,
                successDelete: false
            })
        ),
        on( updateCommentFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( deleteComment, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( deleteCommentSuccess, () => ({
            isLoading: false,
            successUpdate: false,
            successDelete: true
        })
        ),
        on( deleteCommentFailure, (errors) => ({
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
            commentService = inject(CommentService)
        ) => ({
            loadComment$: events
                .on(loadCommentById)
                .pipe(
                    mergeMap((payload) => 
                    commentService.getComment(payload.payload).pipe(
                        map(comment => loadCommentByIdSuccess(comment)),
                        catchError(errors => of(loadCommentByIdFailure(errors)))
                    ))
                ),
            createComment$: events
                .on(createComment)
                .pipe(
                    mergeMap((payload) => 
                    commentService.createUpdateComment(payload.payload.data, payload.payload.params).pipe(
                        map(comment => createCommentSuccess(comment)),
                        catchError(errors => of(createCommentFailure(errors)))
                    ))
                ),
            updateComment$: events
                .on(updateComment)
                .pipe(
                    mergeMap((payload) => 
                    commentService.createUpdateComment(payload.payload.data, payload.payload.params, payload.payload.comment_id).pipe(
                        map(comment => updateCommentSuccess(comment)),
                        catchError(errors => of(updateCommentFailure(errors)))
                    ))
                ),
            deleteComment$: events
                .on(deleteComment)
                .pipe(
                    mergeMap((payload) => 
                    commentService.delComment(payload.payload).pipe(
                        map(() => deleteCommentSuccess()),
                        catchError(errors => of(deleteCommentFailure(errors)))
                    ))
                )

        })    
    )
)