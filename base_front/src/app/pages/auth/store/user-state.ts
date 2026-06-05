import {patchState, signalStore, withMethods, withState} from '@ngrx/signals'
import {withReducer, on, withEffects, Events} from '@ngrx/signals/events'
import { inject } from "@angular/core";
import { catchError, map, mergeMap, of, tap } from "rxjs";
import { AuthUserStateInterface } from '@models/auth';
import { createAuthUserInfo, createAuthUserInfoFailure, createAuthUserInfoSuccess, deleteAuthUserInfo, deleteAuthUserInfoFailure, deleteAuthUserInfoSuccess, loadAuthUserInfo, loadAuthUserInfoFailure, loadAuthUserInfoSuccess, updateAuthUserInfo, updateAuthUserInfoFailure, updateAuthUserInfoSuccess } from './uesr-api-events';
import { AuthService } from '@services/auth.service';
import { Router } from '@angular/router';

export const initialAuthUserState: AuthUserStateInterface = {
    authUser: {
        id: 0,
        username: '',
        email: '',
        phone: '',
        first_name: '',
        last_name: '',
        ru_first_name: null,
        ru_last_name: null,
        role: '',
        existing_image: '',
        small_thumbnail: '',
        vertical_thumbnail: '',
        messangers: []
    },
    isLoading: false,
    successUpdate: false,
    successDelete: false,
    errors: undefined
}

export const AuthUserState = signalStore(
    { providedIn: 'root' },
    withState(initialAuthUserState),
    withMethods((store) => ({
        reset() {
            patchState(store, initialAuthUserState);
        }
    })),
    withReducer(
        on(loadAuthUserInfo, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on(loadAuthUserInfoSuccess, 
            ({payload: authUser}) => ({
                authUser,
                isLoading: false,
                successUpdate: false,
                successDelete: false
            })
        ),
        on(loadAuthUserInfoFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( createAuthUserInfo, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( createAuthUserInfoSuccess,() => ({
            isLoading: false,
            successUpdate: true,
            successDelete: false
        })),
        on( createAuthUserInfoFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( updateAuthUserInfo, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( updateAuthUserInfoSuccess, 
            ({payload: authUser}) => ({
                authUser,
                isLoading: false,
                successUpdate: true,
                successDelete: false
            })
        ),
        on( updateAuthUserInfoFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( deleteAuthUserInfo, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( deleteAuthUserInfoSuccess, () => ({
            isLoading: false,
            successUpdate: false,
            successDelete: true
        })
        ),
        on( deleteAuthUserInfoFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        }))
    ),
    withEffects(
        (   
            store,
            events = inject(Events),
            router = inject(Router),
            authService = inject(AuthService)
        ) => ({
            loadAuthUserInfo$: events
                .on(loadAuthUserInfo)
                .pipe(
                    mergeMap(() => 
                    authService.getAuthUserInfo().pipe(
                        map(authUser => loadAuthUserInfoSuccess(authUser)),
                        catchError(errors => of(loadAuthUserInfoFailure(errors)))
                    ))
                ),
            createAuthUserInfo$: events
                .on(createAuthUserInfo)
                .pipe(
                    mergeMap((payload) => 
                    authService.signUp(payload.payload).pipe(
                        map(() => createAuthUserInfoSuccess()),
                        tap(() => router.navigate(['/auth/login']).then(r => r)),
                        catchError(errors => of(createAuthUserInfoFailure(errors)))
                    ))
                ),
            updateAuthUserInfo$: events
                .on(updateAuthUserInfo)
                .pipe(
                    mergeMap((payload) => 
                    authService.updateUser(payload.payload).pipe(
                        map(authUser => updateAuthUserInfoSuccess(authUser)),
                        catchError(errors => of(updateAuthUserInfoFailure(errors)))
                    ))
                ),
            deleteAuthUserInfo$: events
                .on(deleteAuthUserInfo)
                .pipe(
                    mergeMap((payload) => 
                    authService.deleteUser(payload.payload).pipe(
                        map(() => deleteAuthUserInfoSuccess()),
                        catchError(errors => of(deleteAuthUserInfoFailure(errors)))
                    ))
                )
        })    
    )
)