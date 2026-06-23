import { ImageInterface } from "@models/project"

export interface UserInterface {
    id: number,
    username: string,
    email: string,
    phone: any,
    first_name: string,
    last_name: string,
    ru_first_name: string | null,
    ru_last_name: string | null,
    role: string,
    existing_image: string | null,
    small_thumbnail: string | null,
    vertical_thumbnail: string | null,
    messangers: MessangerInterface[]
}

export interface MessangerInterface {
    id: number,
    icon: string,
    link: string,
    info: string | null,
    ru_info?: string | null,
    messanger_name: string
}

export interface OwnerSiteInterface {
    id: number,
    user: UserInterface,
    messangers: MessangerInterface[],
    ru_messangers: MessangerInterface[],
    label: string,
    ru_label: string | null,
    images: ImageInterface[]
}

export interface OwnerSiteUpdateRequestInterface {
    id: number,
    user: UserInterface,
    messangers: MessangerInterface[],
    ru_messangers: MessangerInterface[],
    label: string,
    ru_label: string | null
}

export interface OwnerSiteStateInterface {
    owner: OwnerSiteInterface,
    isLoading: boolean,
    successUpdate: boolean,
    errors: any 
}

export interface OwnerSiteImagesUpdateRequestInterface {
    images_for_delete: number[],
    images: File[]
}