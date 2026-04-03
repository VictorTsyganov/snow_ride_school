import { UserInterface } from "./layout/owner-site"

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
    images: ImageInterface[],
    show_contacts: boolean,
    author: UserInterface,
    bio: string,
    instructor_category: string | null,
    experience: number,
    rating: number | null
}

export interface ProjectsStateInterface {
    projects: ProjectInterface[],
    isLoading: boolean,
    errors: any
}

export interface ProjectStateInterface {
    project: ProjectInterface,
    isLoading: boolean,
    successUpdate: boolean,
    successDelete: boolean,
    errors: any
}

export interface ProjectUpdateInterface {
    id: number,
    data: FormData
}