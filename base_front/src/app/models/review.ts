export interface ReviewInterface{
    text: string,
    score: number
    id: number,
    project: number,
    author: {
        id: number | null
        username: string,
        first_name: string,
        last_name: string,
        role: string
    },
    pub_date: Date | null
}

export interface ReviewCreateUpdateInterface{
    text: string,
    score: number
}

export interface ReviewCreateRequestInterface {
    params: GetReviewsRequestInterface,
    data: ReviewCreateUpdateInterface
}

export interface ReviewUpdateRequestInterface {
    review_id: number,
    params: GetReviewsRequestInterface,
    data: ReviewCreateUpdateInterface
}

export interface GetReviewsResponseInterface {
    count: number | null,
    next: string |null,
    previous: string | null,
    results: ReviewInterface[]
}

export interface GetReviewsRequestInterface {
    project_id: number
}

export interface GetReviewRequestInterface {
    review_id: number,
    project_id: number
}

export interface ReviewsStateInterface {
    count: number | null,
    next: string |null,
    previous: string | null,
    reviews: ReviewInterface[],
    isLoading: boolean,
    errors: any
}

export interface ReviewStateInterface {
    review: ReviewInterface,
    isLoading: boolean,
    successUpdate: boolean,
    successDelete: boolean,
    errors: any,
    isLoadedReview: boolean
}