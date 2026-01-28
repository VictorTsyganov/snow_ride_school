import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Ensure animations are enabled on the browser (client) bootstrap.
const clientConfig = {
  ...appConfig,
  providers: [...(appConfig.providers ?? []), provideAnimations()],
};

bootstrapApplication(App, clientConfig)
  .catch((err) => console.error(err));
