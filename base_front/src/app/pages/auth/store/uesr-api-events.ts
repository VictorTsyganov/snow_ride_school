import { ISignUpResponse, IUserProfileDelete } from '@models/auth'
import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'

export const loadAuthUserInfo = event('[Auth User] Load Auth User')
export const loadAuthUserInfoSuccess = event('[Auth User] Load Auth User Success', type<ISignUpResponse>())
export const loadAuthUserInfoFailure = event('[Auth User] Load Auth User Failure', type<any>())

export const createAuthUserInfo = event('[Auth User] Create Auth User', type<FormData>())
export const createAuthUserInfoSuccess = event('[Auth User] Create Auth User Success')
export const createAuthUserInfoFailure = event('[Auth User] Create Auth User Failure', type<any>())

export const updateAuthUserInfo = event('[Auth User] Update Auth User', type<FormData>())
export const updateAuthUserInfoSuccess = event('[Auth User] Update Auth User Success', type<ISignUpResponse>())
export const updateAuthUserInfoFailure = event('[Auth User] Update Auth User Failure', type<any>())

export const deleteAuthUserInfo = event('[Auth User] Delete Auth User', type<IUserProfileDelete>())
export const deleteAuthUserInfoSuccess = event('[Auth User] Delete Auth User Success')
export const deleteAuthUserInfoFailure = event('[Auth User] Delete Auth User Failure', type<any>())