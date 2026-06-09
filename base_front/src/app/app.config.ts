import { APP_INITIALIZER, ApplicationConfig, importProvidersFrom, inject, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';
import { ConfigService } from '@services/config.service';
import { Observable } from 'rxjs';
import { authInterceptorProviders } from '@services/interceptors/auth-interceptor';
import { AuthGuard } from '@services/guards/auth.guard';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { LayoutService } from './layout/service/layout.service';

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
    provideHttpClient(withFetch()),
    provideTranslateService({
      fallbackLang: 'ru',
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
    {
      provide: IMAGE_LOADER,
      useFactory: () => {
        const configService = inject(ConfigService);
        const layoutService = inject(LayoutService);
        return (config: ImageLoaderConfig) => {
          const image = config.loaderParams?.['imageData']
          if (!image) {
            return configService.setBackendEndpoint(config.src);
          }
          const requestedWidth = config.width ?? 0;
          if (layoutService.isSmartphone()) {
            return configService.setBackendEndpoint(image.vertical_thumbnail);
          } else if (layoutService.isMobile()) {
            return configService.setBackendEndpoint(image.medium_thumbnail);
          } else {
            return configService.setBackendEndpoint(image.large_thumbnail);
          } 
        };
      }
    },
    providePrimeNG({ theme: { preset: MyPreset, options: { darkModeSelector: '.app-dark' } } })
  ]
};
