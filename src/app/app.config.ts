import { APP_BASE_HREF } from '@angular/common';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Sin <base href> en el HTML: así los enlaces «#contenido» siguen en la página actual.
    { provide: APP_BASE_HREF, useValue: '/' },
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
    // El HTML llega prerenderizado: Angular lo reutiliza y repite los clics hechos antes de hidratar.
    provideClientHydration(withEventReplay()),
  ],
};
