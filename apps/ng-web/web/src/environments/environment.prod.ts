export const environment = {
  production: true,
  apiUrl: 'https://api.ng-fields.ngs.tg/api',
  keycloak: {
    issuer: 'https://auth.ng-fields.ngs.tg/realms/ng-fields',
    redirectUri: 'https://app.ng-fields.ngs.tg/callback',
    clientId: 'ng-fields-web',
    scope: 'openid profile email roles offline_access',
    requireHttps: true
  }
};
