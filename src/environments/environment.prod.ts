export const environment = {
  production: true,
  apiUrl: 'https://your-api-domain.com/api',
  authConfig: {
    clientId: 'your-production-client-id',
    domain: 'your-production-auth-domain',
    redirectUri: 'https://your-domain.com/callback',
    scope: 'openid profile email'
  }
};
