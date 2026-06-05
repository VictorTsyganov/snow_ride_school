import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, inject } from '@angular/core';
import { AppConfigInterface } from '@models/app-config';
import { Observable, of, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {

  config: AppConfigInterface = {
    API_BASE_URL: ''
  }

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  private httpClient = inject(HttpClient)

  initializeApp(): Observable<any> {
    if (isPlatformBrowser(this.platformId)) {
      const translate = inject(TranslateService);
      const defaultLang = 'ru';
      translate.setDefaultLang(defaultLang);
      translate.use(defaultLang).toPromise();
      return this.httpClient.get<AppConfigInterface>("config.json").pipe(
        tap(response => {
          this.config = {
            API_BASE_URL: response.API_BASE_URL
          }
          if(this.isConfigInvalid()){
            throw Error('Could not get app configuration')
          }
        })
      )
    } else {
      return of(null);
    }
  }

  private isConfigInvalid(): boolean {
    return ['', null, undefined].includes(this.config.API_BASE_URL)
  }

  setBackendEndpoint(endpoint: string) {
    const fullUrl = this.config.API_BASE_URL + endpoint
    return fullUrl.replace(/([^:]\/)\/+/g, "$1")
  }
}
