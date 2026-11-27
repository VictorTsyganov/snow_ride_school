import { UserInterface } from "./layout/owner-site"

export interface ImageInterface {
    id: number,
    image_url: string,
    small_thumbnail: string,
    vertical_thumbnail: string,
    medium_thumbnail: string,
    large_thumbnail: string,
    fullscreen_thumbnail: string,
    orientation?: string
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
    rating: number | null,
    riding_type: string | null,
    region: string | null
}

export interface ProjectsStateInterface {
    count: number | null,
    next: string | null,
    previous: string | null,
    projects: ProjectInterface[],
    isLoading: boolean,
    errors: any
}

export interface ProjectStateInterface {
    project: ProjectInterface,
    isLoading: boolean,
    projectLoaded: boolean;
    successUpdate: boolean,
    successDelete: boolean,
    errors: any
}

export interface ProjectUpdateInterface {
    id: number,
    data: FormData
}

export interface GetProjectsRequestInterface {
    author_first_name?: string | null,
    author_last_name?: string | null,
    author_role?: string | null,
    region?: string | null,
    riding_type?: string | null
}

export interface GetProjectsResponseInterface {
    count: number | null,
    next: string |null,
    previous: string | null,
    results: ProjectInterface[]
}

export interface CityInterface {
    coords: {
      lat: string,
      lon: string
    },
    district: string,
    name: string,
    population: number,
    subject: string
}