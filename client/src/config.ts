export default {
  // Parameters for Repowr OAuth2 authorization
  REPOWR_AUTHORIZE_URL: 'https://repowr-staging.us.auth0.com/authorize',
  REPOWR_CLIENT_ID: 'hPJA4Rg2AIRZ2j2fGMiUtvPBlohXx0YQ',
  REPOWR_REDIRECT_URI: 'http://localhost:3000/repowr/callback',
  REPOWR_API_AUDIENCE: 'https://api.repowr-staging.io',
  REPOWR_SCOPE: 'openid profile email offline_access read:listings write:listings',
  REPOWR_STATE: '1234567890',
  REPOWR_SCREEN_HINT: 'externalLogin',
  // This is an ngrok URL that proxies to localhost:3001
  API_BASE_URL: 'https://thornier-arnulfo-seemlier.ngrok-free.dev',
  TOKEN_STORAGE_KEY: 'api_user_token',
};
