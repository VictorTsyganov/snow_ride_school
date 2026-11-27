export interface CommentInterface{
    id: number,
    text: string,
    author: {
        username: string,
        first_name: string,
        last_name: string,
        role: string
    },
    pub_date: Date | null,
    review: string
}

export interface CommentCreateUpdateInterface{
    text: string
}

export interface CommentCreateRequestInterface {
    params: GetCommentsRequestInterface,
    data: CommentCreateUpdateInterface
}

export interface CommentUpdateRequestInterface {
    comment_id: number,
    params: GetCommentsRequestInterface,
    data: CommentCreateUpdateInterface
}

export interface GetCommentsRequestInterface {
    review_id: number,
    project_id: number,
}

export interface GetCommentRequestInterface {
    review_id: number,
    project_id: number,
    comment_id: number
}

export interface GetCommentsResponseInterface {
    count: number | null,
    next: string |null,
    previous: string | null,
    results: CommentInterface[]
}

export interface CommentStateInterface {
    comment: CommentInterface,
    isLoading: boolean,
    successUpdate: boolean,
    successDelete: boolean,
    isLoadedComment: boolean,
    errors: any
}

export interface CommentsStateInterface {
    count: number | null,
    next: string |null,
    previous: string | null,
    comments: CommentInterface[],
    isLoading: boolean,
    errors: any
}