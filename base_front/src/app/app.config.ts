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

export function initializeAppFactory(configService: ConfigService): () => Observable<any> {
  return () => configService.initializeApp()
 }

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
          0: 'blue',
          50: 'blue',
          100: 'blue',
          200: 'blue',
          300: 'blue',
          400: 'blue',
          500: 'blue',
          600: 'blue',
          700: 'blue',
          800: 'blue',
          900: 'blue',
          950: 'blue'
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
