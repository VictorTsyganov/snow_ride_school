import { APP_INITIALIZER, ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { ConfigService } from '@services/config.service';
import { Observable } from 'rxjs';
import { authInterceptorProviders } from '@services/interceptors/auth-interceptor';
import { AuthGuard } from '@services/guards/auth.guard';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

export function initializeAppFactory(configService: ConfigService): () => Observable<any> {
  return () => configService.initializeApp()
}

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
          0: '#006db1',
          50: '#006db1',
          100: '#006db1',
          200: '#006db1',
          300: '#006db1',
          400: '#006db1',
          500: '#006db1',
          600: '#006db1',
          700: '#006db1',
          800: '#006db1',
          900: '#006db1',
          950: '#006db1'
        }
    }
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(),
    provideTranslateService({
      defaultLanguage: 'ru',
      loader: provideTranslateHttpLoader({
        prefix: './i18n/',
        suffix: '.json'
      })
    }),
    importProvidersFrom(HttpClientModule, ),
    authInterceptorProviders,
    ConfigService,
    AuthGuard,
    {
        provide: APP_INITIALIZER,
        useFactory: initializeAppFactory,
        multi: true,
        deps: [ConfigService]
    },
    providePrimeNG({ theme: { preset: MyPreset, options: { darkModeSelector: '.app-dark' } } })
  ]
};
