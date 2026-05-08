import { GetProjectsRequestInterface, GetProjectsResponseInterface, ProjectInterface } from '@models/project'
import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'

export const loadProjects = event('[Projects] Load Projects', type<GetProjectsRequestInterface>() || undefined)
export const loadProjectsSuccess = event('[Projects] Load Projects Success', type<GetProjectsResponseInterface>())
export const loadProjectsFailure = event('[Projects] Load Projects Failure', type<any>())

export const loadProjectsNextPage = event('[Projects] Load Projects Next Page', type<string>())
export const loadProjectsNextPageSuccess = event('[Projects] Load Projects Next Page Success', type<GetProjectsResponseInterface>())
export const loadProjectsNextPageFailure = event('[Projects] Load Projects Next Page Failure', type<any>())