import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from '../../../environments/environment';

export const authConfig: AuthConfig = {
  issuer: environment.keycloak.issuer,
  redirectUri: environment.keycloak.redirectUri,
  clientId: environment.keycloak.clientId,
  responseType: 'code',
  scope: environment.keycloak.scope,
  requireHttps: environment.keycloak.requireHttps,
  showDebugInformation: !environment.production,
  clearHashAfterLogin: true,
  strictDiscoveryDocumentValidation: false,
  oidc: true,
};
