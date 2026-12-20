import { bootstrapApplication } from '@angular/platform-browser';
import { SiteShell } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(SiteShell, appConfig).catch((error) => {
  document.dispatchEvent(new Event('startup-complete'));
  document.getElementById('startup-loader')?.remove();
  console.error(error);
});
