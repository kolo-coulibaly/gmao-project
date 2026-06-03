import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withRouterConfig, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';
import { keycloakProviders } from './keycloak.config';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { GlobalIconService } from './core/global-icon.service';
import { IconService } from 'carbon-components-angular';
import { AppStateService } from './core/app-state.service';

export const appConfig: ApplicationConfig = {
  providers: [
    IconService,
    GlobalIconService,
    AppStateService,
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes,
      withRouterConfig({onSameUrlNavigation:'reload'}), 
      withInMemoryScrolling({scrollPositionRestoration:'top', anchorScrolling: 'enabled'}), 
      withViewTransitions()),
    ...keycloakProviders,
    provideHttpClient(withFetch())
    
  ]
};