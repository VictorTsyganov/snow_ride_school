import { ChangePassword } from "@pages/auth/change-password"

export const APP_CONSTANTS = {
    RU_APP_MENU_ITEMS: [
        {id: '1', label: 'Райдеры', routerLink: '/riders', visible: true, icon: 'pi pi-fw pi-images' },
        {id: '2', label: 'Контакты', routerLink: '/contacts', visible: true, icon: 'pi pi-fw pi-address-book' },
        {id: '3', label: 'Вакансии', routerLink: '/vacancies', visible: false, icon: 'pi pi-fw pi-linkedin' },
        {id: '4', label: 'Партнеры', routerLink: '/partners', visible: false, icon: 'pi pi-fw pi-briefcase' },
    ],
    EN_APP_MENU_ITEMS: [
        {id: '1', label: 'Riders', routerLink: ['/riders'], visible: true, icon: 'pi pi-fw pi-images' },
        {id: '2', label: 'Contacts', routerLink: ['/contacts'], visible: true, icon: 'pi pi-fw pi-address-book' },
        {id: '3', label: 'Vacancies', routerLink: ['/vacancies'], visible: false, icon: 'pi pi-fw pi-linkedin' },
        {id: '4', label: 'Partners', routerLink: ['/partners'], visible: false, icon: 'pi pi-fw pi-briefcase' },
    ],
EN_LANGUAGE_BTN: { label: 'Language', icon: 'EN' },
RU_LANGUAGE_BTN: { label: 'Язык', icon: 'RU' },
EN_AUTH_BTN: { label: 'Authorization', icon: 'pi pi-user' },
RU_AUTH_BTN: { label: 'Авторизация', icon: 'pi pi-user' },
EN_USER_PROFILE_BTN: { label: 'Profile', icon: 'pi pi-user' },
RU_USER_PROFILE_BTN: { label: 'Профиль', icon: 'pi pi-user' },
EN_LOGOUT_BTN: { label: 'Logout', icon: 'pi pi-times' },
RU_LOGOUT_BTN: { label: 'Выход', icon: 'pi pi-times' },

    
}

export const constants = {
  TOKEN_KEY: 'accessToken',
  REFRESH_TOKEN_KEY: 'refreshToken',
  TOKEN_HEADER_KEY: 'Authorization',
  USER_ROLE_KEY: 'userRole',

  VALIDATION_MESSAGE : {
    REQUIRED: 'Поле обязательно для ввода'
  },

}

export const apiEndpoint = {
  AuthEndpoint: {
    login: 'auth/jwt/create',
    refresh: 'auth/jwt/refresh',
    verify: 'auth/jwt/verify',
    users: 'auth/users/',
    authUserInfo: 'auth/users/me/',
    changePassword: 'auth/users/set_password/',
    resetPasswordConfirm: 'auth/users/reset_password_confirm/',
    resetPassword: 'auth/users/reset_password/',
  },
  ProjectsEndpoints: {
    projects: 'api/projects/'
  },
  OwnerSiteEndpoints: {
    owner: 'api/owner/1/',
    ownerImages: 'api/owner-images/'
  }
}