import getConfig from '../config';

export type RepowrCredentials = {
  access_token: string;
  refresh_token: string;
  id_token: string;
  scope: string;
  expires_in: number;
  token_type: string;
}

async function getToken(code: string): Promise<RepowrCredentials> {
  const config = getConfig();

  const response = await fetch(`${config.REPOWR_AUTHORIZATION_URL}/oauth/token`, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: config.REPOWR_CLIENT_ID,
      client_secret: config.REPOWR_CLIENT_SECRET,
      code,
      redirect_uri: config.REPOWR_REDIRECT_URI,
    }),
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to get token');
  }

  const data = await response.json() as RepowrCredentials;
  return data;
}

export { getToken };
