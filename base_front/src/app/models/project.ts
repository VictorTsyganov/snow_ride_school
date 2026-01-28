export interface ImageInterface {
    id: number,
    image_url: string,
    small_thumbnail: string,
    medium_thumbnail: string,
    large_thumbnail: string,
    fullscreen_thumbnail: string
}

export interface ProjectInterface {
    id: number,
    title: string,
    description: string,
    images: ImageInterface[]
}

export interface ProjectsStateInterface {
    projects: ProjectInterface[],
    isLoading: boolean,
    errors: any
}

export interface ProjectStateInterface {
    project: ProjectInterface,
    isLoading: boolean,
    errors: any
}