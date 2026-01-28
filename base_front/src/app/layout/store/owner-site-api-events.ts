import {type} from '@ngrx/signals'
import {event} from '@ngrx/signals/events'
import { OwnerSiteInterface } from '@models/layout/owner-site'

export const loadOwnerSite = event('[Owner] Load Owner')
export const loadOwnerSiteSuccess = event('[Owner] Load Owner Success', type<OwnerSiteInterface>())
export const loadOwnerSiteFailure = event('[Owner] Load Owner Failure', type<any>)