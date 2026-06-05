import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, effect, signal, computed, inject } from '@angular/core';
import { catchError, Observable, Subject, throwError } from 'rxjs';
import {getWindow} from "ssr-window";
import { OwnerSiteInterface, OwnerSiteImagesUpdateRequestInterface, OwnerSiteUpdateRequestInterface } from '../../models/layout/owner-site';
import { ConfigService } from '@services/config.service';
import { apiEndpoint } from '@models/constants/constants';
import { ErrorService } from '@services/error.service';

export interface layoutConfig {
    preset?: string;
    primary?: string;
    surface?: string | undefined | null;
    darkTheme?: boolean;
    menuMode?: string;
    enLanguage?: boolean;
}

interface LayoutState {
    staticMenuDesktopInactive?: boolean;
    overlayMenuActive?: boolean;
    configSidebarVisible?: boolean;
    staticMenuMobileActive?: boolean;
    menuHoverActive?: boolean;
}

interface MenuChangeEvent {
    key: string;
    routeEvent?: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class LayoutService {
    private http = inject(HttpClient)
    _config: layoutConfig = {
        preset: 'Aura',
        primary: 'emerald',
        surface: null,
        darkTheme: false,
        menuMode: 'overlay',
        enLanguage: false
    };

    _state: LayoutState = {
        staticMenuDesktopInactive: false,
        overlayMenuActive: false,
        configSidebarVisible: false,
        staticMenuMobileActive: false,
        menuHoverActive: false
    };

    layoutConfig = signal<layoutConfig>(this._config);

    layoutState = signal<LayoutState>(this._state);

    private configUpdate = new Subject<layoutConfig>();

    private overlayOpen = new Subject<any>();

    private menuSource = new Subject<MenuChangeEvent>();

    private resetSource = new Subject();

    menuSource$ = this.menuSource.asObservable();

    resetSource$ = this.resetSource.asObservable();

    configUpdate$ = this.configUpdate.asObservable();

    overlayOpen$ = this.overlayOpen.asObservable();

    theme = computed(() => (this.layoutConfig()?.darkTheme ? 'light' : 'dark'));

    isSidebarActive = computed(() => this.layoutState().overlayMenuActive || this.layoutState().staticMenuMobileActive);

    isDarkTheme = computed(() => this.layoutConfig().darkTheme);

    isEnLanguage = computed(() => this.layoutConfig().enLanguage);

    getPrimary = computed(() => this.layoutConfig().primary);

    getSurface = computed(() => this.layoutConfig().surface);

    isOverlay = computed(() => this.layoutConfig().menuMode === 'overlay');

    transitionComplete = signal<boolean>(false);

    apiEndpoint!: any

    private initialized = false;

    private configService = inject(ConfigService)

    private errorService = inject(ErrorService)

    constructor() {
        this.apiEndpoint = apiEndpoint
        effect(() => {
            const config = this.layoutConfig();
            if (config) {
                this.onConfigUpdate();
            }
        });

        effect(() => {
            const config = this.layoutConfig();
            if (!this.initialized || !config) {
                this.initialized = true;
                return;
            }

            this.handleDarkModeTransition(config);
        });
    }

    private handleDarkModeTransition(config: layoutConfig): void {
        if ((document as any).startViewTransition) {
            this.startViewTransition(config);
        } else {
            this.toggleDarkMode(config);
            this.onTransitionEnd();
        }
    }

    private startViewTransition(config: layoutConfig): void {
        const transition = (document as any).startViewTransition(() => {
            this.toggleDarkMode(config);
        });

        transition.ready
            .then(() => {
                this.onTransitionEnd();
            })
            .catch(() => {});
    }

    toggleDarkMode(config?: layoutConfig): void {
        const _config = config || this.layoutConfig();
        if (_config.darkTheme) {
            document.documentElement.classList.add('app-dark');
        } else {
            document.documentElement.classList.remove('app-dark');
        }
    }

    private onTransitionEnd() {
        this.transitionComplete.set(true);
        setTimeout(() => {
            this.transitionComplete.set(false);
        });
    }

    onMenuToggle() {
        if (this.isOverlay()) {
            this.layoutState.update((prev) => ({ ...prev, overlayMenuActive: !this.layoutState().overlayMenuActive }));
            if (this.layoutState().overlayMenuActive) {
                this.overlayOpen.next(null);
            }
        }

        if (this.isDesktop()) {
            this.layoutState.update((prev) => ({ ...prev, staticMenuDesktopInactive: !this.layoutState().staticMenuDesktopInactive }));
        } else {
            this.layoutState.update((prev) => ({ ...prev, staticMenuMobileActive: !this.layoutState().staticMenuMobileActive }));

            if (this.layoutState().staticMenuMobileActive) {
                this.overlayOpen.next(null);
            }
        }
    }

    isDesktop() {
        return getWindow().innerWidth > 991
    }

    isMobile() {
        return getWindow().innerWidth <= 991
    }

    isSmartphone() {
        return getWindow().innerWidth <= 500
    }

    onConfigUpdate() {
        this._config = { ...this.layoutConfig() };
        this.configUpdate.next(this.layoutConfig());
    }

    onMenuStateChange(event: MenuChangeEvent) {
        this.menuSource.next(event);
    }

    reset() {
        this.resetSource.next(true);
    }

    getOwnersSite(): Observable<OwnerSiteInterface> {
        return this.http.get<OwnerSiteInterface>(this.configService.setBackendEndpoint(apiEndpoint.OwnerSiteEndpoints.owner))
        // .pipe(
        //     catchError(this.errorHandler.bind(this))
        // )
    }

    updateOwnersSite(data: OwnerSiteUpdateRequestInterface): Observable<OwnerSiteInterface> {
        return this.http.patch<OwnerSiteInterface>(this.configService.setBackendEndpoint(apiEndpoint.OwnerSiteEndpoints.owner), data)
        .pipe(
            catchError(this.errorHandler.bind(this))
        )
    }

    updateOwnersSiteImages(data: FormData): Observable<OwnerSiteImagesUpdateRequestInterface> {
        return this.http.post<OwnerSiteImagesUpdateRequestInterface>(this.configService.setBackendEndpoint(apiEndpoint.OwnerSiteEndpoints.ownerImages), data)
        .pipe(
            catchError(this.errorHandler.bind(this))
        )
    }

    private errorHandler(error: HttpErrorResponse) {
        this.errorService.handle(error)
        return throwError(() => error)
    }
}
