export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  keycloak: {
    issuer: 'http://localhost:9090/realms/ng-fields',
    redirectUri: 'http://localhost:4200/callback',
    clientId: 'ng-fields-web',
    scope: 'openid profile email roles offline_access',
    requireHttps: false
  }
};
