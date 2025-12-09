import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection, APP_INITIALIZER } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { provideHttpClient } from '@angular/common/http';
import Aura from '@primeuix/themes/aura';
import { myAura } from './presets/my-aura.preset';
import { diaPreset } from './presets/dia.preset';
import { routes } from './app.routes';
import { AppConfigService } from './services/app-config-service';

// Инициализация конфига
function initializeApp(appConfigService: AppConfigService) {
  console.log(Aura);
      return () => appConfigService.loadConfig();
    }
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimationsAsync(),
        providePrimeNG({
            theme: {
                preset: myAura,
                options: {
                    darkModeSelector: '.my-app-dark'
                }
            }
        }),
    AppConfigService,
      {
        provide: APP_INITIALIZER,
        useFactory: initializeApp,
        deps: [AppConfigService],
        multi: true
      }
  ]
};
