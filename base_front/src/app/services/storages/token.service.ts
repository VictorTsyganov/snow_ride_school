import {inject, Injectable, PLATFORM_ID} from '@angular/core';
import {constants} from "@models/constants/constants";
import {Router} from "@angular/router";
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private router = inject(Router)
  private readonly platformId = inject(PLATFORM_ID);

  public getAccessToken(): string | null {
      return isPlatformBrowser(this.platformId)? sessionStorage.getItem(constants.TOKEN_KEY) : null
  }

  public getRefreshToken(): string | null {
    return isPlatformBrowser(this.platformId)? sessionStorage.getItem(constants.REFRESH_TOKEN_KEY) : null
  }

  public saveRefreshToken(refreshToken: string): void {
    isPlatformBrowser(this.platformId)? sessionStorage.removeItem(constants.REFRESH_TOKEN_KEY) : null
    isPlatformBrowser(this.platformId)? sessionStorage.setItem(constants.REFRESH_TOKEN_KEY, refreshToken) : null
  }

  public saveAccessToken(accessToken: string): void {
    isPlatformBrowser(this.platformId)? sessionStorage.removeItem(constants.TOKEN_KEY) : null
    isPlatformBrowser(this.platformId)? sessionStorage.setItem(constants.TOKEN_KEY, accessToken) : null
  }

  public saveUserRole(role: string): void {
    isPlatformBrowser(this.platformId)? sessionStorage.setItem(constants.USER_ROLE_KEY, role) : null
  }

  public saveUserName(username: string): void {
    isPlatformBrowser(this.platformId)? sessionStorage.setItem(constants.USER_NAME_KEY, username) : null
  }

  public getUserRole(): string | null {
    return isPlatformBrowser(this.platformId)? sessionStorage.getItem(constants.USER_ROLE_KEY) : null
  }

  public getUserName(): string | null {
    return isPlatformBrowser(this.platformId)? sessionStorage.getItem(constants.USER_NAME_KEY) : null
  }

  signOut(): void {
    isPlatformBrowser(this.platformId)? sessionStorage.clear() : null
    this.router.navigate(['']).then(r => r)
  }
}
