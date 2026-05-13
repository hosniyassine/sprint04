import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideKeycloakAngular } from './keycloak.config';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { includeBearerTokenInterceptor } from 'keycloak-angular';

export const appConfig: ApplicationConfig = {
  providers:
  
  [provideZoneChangeDetection({ eventCoalescing: true }),
  provideKeycloakAngular(), 
  provideRouter(routes),
  provideHttpClient(withInterceptors([includeBearerTokenInterceptor]))]
};
