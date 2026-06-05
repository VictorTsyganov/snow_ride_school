import { Component, HostListener, inject, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { LayoutService } from '../service/layout.service';
import { APP_CONSTANTS } from '../../models/constants/constants';
import { UIButton } from '../../models/ui/btn';
import { OwnerSiteState } from '../store/owner-site-state';
import { AuthService } from '@services/auth.service';
import { AuthUserState } from '@pages/auth/store/user-state';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { TooltipModule } from 'primeng/tooltip';
import { ProjectState } from '@pages/projects/store/project-state';

@Component({
    selector: 'app-topbar',
    standalone: true,
    imports: [
        RouterModule,
        CommonModule,
        StyleClassModule,
        TranslatePipe,
        TooltipModule
    ],
    template: ` <div class="layout-topbar">
        <div class="layout-topbar-logo-container">
            @if(layoutService.isMobile()){
            <div class="layout-topbar-actions">
                <div class="layout-config-menu">
                <button class="layout-menu-button layout-topbar-action" (click)="layoutService.onMenuToggle()">
                    <i class="pi pi-bars"></i>
                </button>
                </div>
            </div>}
            <div style="width: max-content;">
                <a class="layout-topbar-logo" [routerLink]="['/']">
                    <img src="logo.ico" alt="Школа обучения катанию на сноуборде">
                    
                    <h3 class="active-hover-link no-wrap" routerLinkActive="active-link-main-page" [routerLinkActiveOptions]="{exact: true}">
                        {{layoutService.isEnLanguage()? ownerSite.owner().label : ownerSite.owner().ru_label}}
                    </h3>
                    
                </a>
            </div>
        </div>
        <div class="layout-topbar-menu-container">
            @if(this.layoutService.isDesktop()){@for(item of menuLinks; track item.id){<div class="layout-topbar-menu-item">
                @if(item.visible){<a class="layout-topbar-logo" routerLink="/{{item.routerLink}}">  
                    <i class="{{item.icon}} active-hover-link" routerLinkActive="active-link"></i>          
                    <h3 class="active-hover-link" routerLinkActive="active-link">{{item.label}}</h3>   
                </a>}
            </div>}}
        </div>
        <div class="layout-topbar-actions">
            <div class="layout-config-menu">
                <button type="button" class="layout-topbar-action" (click)="toggleDarkMode()">
                    <i [ngClass]="{ 'pi ': true, 'pi-sun': layoutService.isDarkTheme(), 'pi-moon': !layoutService.isDarkTheme() }"></i>
                </button>
            </div>
            <button class="layout-topbar-menu-button layout-topbar-action" (click)="showTopbarMenu = !showTopbarMenu">
                <i class="pi pi-ellipsis-v"></i>
            </button>
            <div class="layout-topbar-menu" [ngStyle]="topbarMenuStyle">
                <div class="layout-topbar-menu-content">
                    <button type="button" class="layout-topbar-action" (click)="toggleLanguage()">
                        <i class="pi" style="font-size-adjust: from-font;">{{layoutService.isEnLanguage()? ru_btn_lang.icon : en_btn_lang.icon}}</i>
                        <span>{{'TOPBAR.LANG_BTN_LABEL' | translate }}</span>
                    </button>
                    @if(!authService.isAuthenticated()){<button type="button" class="layout-topbar-action" routerLink="/auth/login" (click)="toggleAuth()">
                        <i [ngClass]="authBtnIconClass"></i>
                        <span>{{'TOPBAR.AUTH_BTN_LABEL' | translate }}</span>
                    </button>} @else {
                    @if (!authService.isAdmin()) {<button type="button" class="layout-topbar-action" routerLink="/auth/sign-up" (click)="toggleAuth()">
                        <i [ngClass]="authBtnIconClass"></i>
                        <span>{{'TOPBAR.USER_PROFILE_BTN_LABEL' | translate}}</span>
                    </button>} @else {
                        <button
                            type="button"
                            class="layout-topbar-action"
                            routerLink="/owner-update"
                            pTooltip="{{layoutService.isEnLanguage() ? 'Update owner site data' : 'Обновить данные владельца сайта'}}" 
                            tooltipPosition="bottom"
                            (click)="showTopbarMenu = false"
                        >
                            <i class="pi pi-pencil"></i>
                            <span>{{'TOPBAR.EDIT_SITE_BTN_LABEL' | translate}}</span>
                        </button>
                    }
                    <button type="button" class="layout-topbar-action" routerLink="/" (click)="toggleLogout()">
                        <i [ngClass]="logoutBtnIconClass"></i>
                        <span>{{'TOPBAR.LOGOUT_BTN_LABEL' | translate}}</span>
                    </button>
                    }
                </div>
            </div>
        </div>
    </div>`
})
export class AppTopbar implements OnInit {
    public authService = inject(AuthService)
    public ownerSite = inject(OwnerSiteState)
    ru_btn_lang: UIButton = APP_CONSTANTS.RU_LANGUAGE_BTN;
    en_btn_lang: UIButton = APP_CONSTANTS.EN_LANGUAGE_BTN;
    ru_btn_auth: UIButton = APP_CONSTANTS.RU_AUTH_BTN;
    en_btn_auth: UIButton = APP_CONSTANTS.EN_AUTH_BTN;
    ru_btn_user_profile: UIButton = APP_CONSTANTS.RU_USER_PROFILE_BTN;
    en_btn_user_profile: UIButton = APP_CONSTANTS.EN_USER_PROFILE_BTN;
    ru_btn_logout: UIButton = APP_CONSTANTS.RU_LOGOUT_BTN;
    en_btn_logout: UIButton = APP_CONSTANTS.EN_LOGOUT_BTN;
    menuLinks!: MenuItem[]

    showTopbarMenu: boolean = false;

    public layoutService = inject(LayoutService)
    private projectState = inject(ProjectState)
    private authUserState = inject(AuthUserState)
    private translate = inject(TranslateService)

    ngOnInit(): void {
        if (this.layoutService.isDesktop()) {
            this.showTopbarMenu = true
        } else {
            this.showTopbarMenu = false
        }

        this.setMenuLinks();
    }

    private setMenuLinks(): void {
        if (this.layoutService.isEnLanguage()) {
            this.menuLinks = APP_CONSTANTS.EN_APP_MENU_ITEMS;
        } else {
            this.menuLinks = APP_CONSTANTS.RU_APP_MENU_ITEMS;
        }
    }

    toggleLanguage() {
        this.layoutService.layoutConfig.update((state) => ({ ...state, enLanguage: !state.enLanguage }));
        this.setMenuLinks();
        this.changeLang(this.layoutService.isEnLanguage() ? 'en' : 'ru');
        this.showTopbarMenu = false;
    }

    private changeLang(lang: string) {
        this.translate.use(lang);
    }

    toggleAuth() {
        this.showTopbarMenu = false;
    }

    toggleLogout() {
        this.showTopbarMenu = false;
        this.authUserState.reset()
        this.projectState.reset()
        this.authService.logOut()
    }

    toggleDarkMode() {
        this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    }

    @HostListener('window:resize', ['$event'])
    onResize(event: any) {
        if (event.target.innerWidth < 991) {
            this.showTopbarMenu = false;
        }
    }

    get topbarMenuStyle() {
        return {
            'display': (!this.layoutService.isDesktop() && !this.showTopbarMenu) ? 'none' : 'block',
        }
    }

    get authBtnIconClass(): string | string[] | Record<string, boolean> {
        return this.layoutService.isEnLanguage() ? this.ru_btn_auth.icon : this.en_btn_auth.icon;
    }

    get logoutBtnIconClass(): string | string[] | Record<string, boolean> {
        return this.layoutService.isEnLanguage() ? this.ru_btn_logout.icon : this.en_btn_logout.icon;
    }

}
