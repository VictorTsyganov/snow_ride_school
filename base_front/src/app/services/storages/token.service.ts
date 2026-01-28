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

  signOut(): void {
    isPlatformBrowser(this.platformId)? sessionStorage.clear() : null
    this.router.navigate(['']).then(r => r)
  }
}
