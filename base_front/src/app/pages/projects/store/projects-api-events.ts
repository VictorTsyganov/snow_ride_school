import { ProjectInterface } from '@models/project'
import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'

export const loadProjects = event('[Projects] Load Projects')
export const loadProjectsSuccess = event('[Projects] Load Projects Success', type<ProjectInterface[]>())
export const loadProjectsFailure = event('[Projects] Load Projects Failure', type<any>)