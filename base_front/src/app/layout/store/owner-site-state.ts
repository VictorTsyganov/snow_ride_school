import { OwnerSiteStateInterface } from "@models/layout/owner-site";
import {signalStore, withState} from '@ngrx/signals'
import {withReducer, on, withEffects, Events} from '@ngrx/signals/events'
import { loadOwnerSite, loadOwnerSiteFailure, loadOwnerSiteSuccess } from "./owner-site-api-events";
import { inject } from "@angular/core";
import { LayoutService } from "../service/layout.service";
import { catchError, map, mergeMap, of } from "rxjs";

export const initialOwnerSiteState: OwnerSiteStateInterface = {
    owner: {
        id: 1,
        user: {
            id: 1,
            username: 'username',
            email: 'mail@mail.ma',
            phone: +70000000000,
            first_name: 'first_name',
            last_name: 'last_name',
            ru_first_name: 'ru_first_name',
            ru_last_name: 'ru_last_name',
            role: 'admin'
        },
        messangers: [],
        ru_messangers: [],
        label: 'Site label',
        ru_label: 'ru_label',
        images: []
    },
    isLoading: false,
    errors: null
}

export const OwnerSiteState = signalStore(
    { providedIn: 'root' },
    withState(initialOwnerSiteState),
    withReducer(
        on(loadOwnerSite, () => ({
            isLoading: true,
        })),
        on(loadOwnerSiteSuccess, 
            ({payload: owner}) => ({owner, isLoading: false})
        ),
        on(loadOwnerSiteFailure, (errors) => ({
            isLoading: false,
            errors
        }))
    ),
    withEffects(
        (   
            store,
            events = inject(Events),
            layoutservice = inject(LayoutService)
        ) => ({
            loadOwnerSite$: events
                .on(loadOwnerSite)
                .pipe(
                    mergeMap(() => 
                    layoutservice.getOwnersSite().pipe(
                        map(ownerSite => loadOwnerSiteSuccess(ownerSite)),
                        catchError(errors => of(loadOwnerSiteFailure(errors)))
                    ))
                )
        })    
    )
)