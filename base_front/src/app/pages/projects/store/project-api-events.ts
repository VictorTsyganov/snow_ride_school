import { ProjectInterface, ProjectUpdateInterface } from '@models/project'
import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'

export const loadProjectById = event('[Projects] Load Project by ID', type<number>())
export const loadProjectByIdSuccess = event('[Projects] Load Project by ID Success', type<ProjectInterface>())
export const loadProjectByIdFailure = event('[Projects] Load Project by ID Failure', type<any>())

export const loadMyProject = event('[Projects] Load My Project')
export const loadMyProjectSuccess = event('[Projects] Load My Project Success', type<ProjectInterface>())
export const loadMyProjectFailure = event('[Projects] Load My Project Failure', type<any>())

export const createProject = event('[Projects] Create Project', type<FormData>())
export const createProjectSuccess = event('[Projects] Create Project Success', type<ProjectInterface>())
export const createProjectFailure = event('[Projects] Create Project Failure', type<any>())

export const updateProject = event('[Projects] Update Project', type<ProjectUpdateInterface>(),)
export const updateProjectSuccess = event('[Projects] Update Project Success', type<ProjectInterface>())
export const updateProjectFailure = event('[Projects] Update Project Failure', type<any>())

export const deleteProject = event('[Projects] Delete Project', type<number>())
export const deleteProjectSuccess = event('[Projects] Delete Project Success')
export const deleteProjectFailure = event('[Projects] Delete Project Failure', type<any>())