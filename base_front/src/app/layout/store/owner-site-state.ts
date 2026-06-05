import { OwnerSiteStateInterface } from "@models/layout/owner-site";
import {signalStore, withComputed, withState} from '@ngrx/signals'
import {withReducer, on, withEffects, Events} from '@ngrx/signals/events'
import { loadOwnerSite, loadOwnerSiteFailure, loadOwnerSiteSuccess, updateOwnerSite, updateOwnerSiteFailure, updateOwnerSiteSuccess } from "./owner-site-api-events";
import { computed, inject } from "@angular/core";
import { LayoutService } from "../service/layout.service";
import { catchError, map, mergeMap, of } from "rxjs";

export const initialOwnerSiteState: OwnerSiteStateInterface = {
    owner: {
        id: 1,
        user: {
            id: 1,
            username: 'snowrideschool',
            email: 'snowrideschool@mail.ru',
            phone: +79652084093,
            first_name: 'Victor',
            last_name: 'Tsyganov',
            ru_first_name: 'Виктор',
            ru_last_name: 'Цыганов',
            role: 'admin',
            existing_image: null,
            small_thumbnail: null,
            vertical_thumbnail: null,
            messangers: []
        },
        messangers: [
            {
            id: 3,
            messanger_name: "telegram",
            icon: "pi pi-telegram",
            link: "https://t.me/snowrideschool",
            info: ""
        },
        {
            id: 2,
            messanger_name: "whatsapp",
            icon: "pi pi-whatsapp",
            link: "https://wa.me/79652084093",
            info: "*  Meta is recognized as an extremist organization in  Russia!"
        },
        {
            id: 1,
            messanger_name: "instagram",
            icon: "pi pi-instagram",
            link: "https://instagram.com/snowrideschool",
            info: "*  Meta is recognized as an extremist organization in  Russia!"
        }
        ],
        ru_messangers: [
            {
            id: 6,
            messanger_name: "telegram_ru",
            icon: "pi pi-telegram",
            link: "https://t.me/snowrideschool",
            info: ""
        },
        {
            id: 5,
            messanger_name: "whatsapp_ru",
            icon: "pi pi-whatsapp",
            link: "https://wa.me/79652084093",
            info: "*  Meta признана экстремистской организацией на территории РФ"
        },
        {
            id: 4,
            messanger_name: "instagram_ru",
            icon: "pi pi-instagram",
            link: "https://instagram.com/snowrideschool",
            info: "*  Meta признана экстремистской организацией на территории РФ"
        }
        ],
        label: 'Snow ride school',
        ru_label: 'Синий мастер',
        images: []
    },
    isLoading: false,
    successUpdate: false,
    errors: null
}

export const OwnerSiteState = signalStore(
    { providedIn: 'root' },
    withState(initialOwnerSiteState),
    withComputed(({ owner }) => ({
        horisontalImages: computed(() => {
            return owner().images.filter(image => image.orientation === 'horizontal');
        }),
        verticalImages: computed(() => {
            return owner().images.filter(image => image.orientation === 'vertical');
        })
    })),
    withReducer(
        on(loadOwnerSite, () => ({
            isLoading: true,
            successUpdate: false
        })),
        on(loadOwnerSiteSuccess, 
            ({payload: owner}) => ({
                owner, 
                isLoading: false,
                successUpdate: false
            })
        ),
        on(loadOwnerSiteFailure, (errors) => ({
            isLoading: false,
            errors
        })),
        on(updateOwnerSite, () => ({
            isLoading: true,
            successUpdate: false,
        })),
        on(updateOwnerSiteSuccess, 
            ({payload: owner}) => ({
                owner,
                isLoading: false,
                successUpdate: true
            })
        ),
        on(updateOwnerSiteFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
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
                ),
            updateOwnerSite$: events
                .on(updateOwnerSite)
                .pipe(
                    mergeMap((payload) => 
                    layoutservice.updateOwnersSite(payload.payload).pipe(
                        map(ownerSite => updateOwnerSiteSuccess(ownerSite)),
                        catchError(errors => of(updateOwnerSiteFailure(errors)))
                    ))
                )
        })    
    )
)