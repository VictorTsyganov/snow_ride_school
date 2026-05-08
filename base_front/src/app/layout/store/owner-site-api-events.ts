import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'
import { OwnerSiteInterface, OwnerSiteUpdateRequestInterface } from '@models/layout/owner-site'

export const loadOwnerSite = event('[Owner] Load Owner')
export const loadOwnerSiteSuccess = event('[Owner] Load Owner Success', type<OwnerSiteInterface>())
export const loadOwnerSiteFailure = event('[Owner] Load Owner Failure', type<any>())

export const updateOwnerSite = event('[Owner] Update Owner', type<OwnerSiteUpdateRequestInterface>())
export const updateOwnerSiteSuccess = event('[Owner] Update Owner Success', type<OwnerSiteInterface>())
export const updateOwnerSiteFailure = event('[Owner] Update Owner Failure', type<any>())