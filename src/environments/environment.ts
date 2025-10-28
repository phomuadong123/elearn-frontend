export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  authConfig: {
    clientId: 'your-client-id',
    domain: 'your-auth-domain',
    redirectUri: 'http://localhost:4200/callback',
    scope: 'openid profile email'
  }
};
