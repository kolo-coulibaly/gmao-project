import { EnvironmentProviders, Provider } from '@angular/core';
import { provideKeycloak } from 'keycloak-angular';

export const keycloakProviders: (EnvironmentProviders | Provider)[] = [
  provideKeycloak({
    config: {
      url: 'https://sso.cloudpulse-ci.com/',
      realm: 'cloudpulse',
      clientId: 'gmao'
    },
    initOptions: {
      onLoad: 'login-required',
      checkLoginIframe: false,
      redirectUri: `${window.location.origin}/`,
      enableLogging: true
    }
  })
];