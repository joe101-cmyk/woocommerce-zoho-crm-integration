require('dotenv').config();

const axios = require('axios');

let cachedAccessToken = null;
let tokenExpiresAt = 0;

async function refreshZohoAccessToken(force = false) {
  const now = Date.now();

  if (!force && cachedAccessToken && now < tokenExpiresAt) {
    return cachedAccessToken;
  }

  console.log('Refreshing Zoho token...');

  try {
    const formBody = new URLSearchParams();
    formBody.append('grant_type', 'refresh_token');
    formBody.append('client_id', process.env.ZOHO_CLIENT_ID || '');
    formBody.append('client_secret', process.env.ZOHO_CLIENT_SECRET || '');
    formBody.append('refresh_token', process.env.ZOHO_REFRESH_TOKEN || '');

    const response = await axios.post(
      process.env.ZOHO_AUTH_BASE_URL || 'https://accounts.zoho.com/oauth/v2/token',
      formBody.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    );

    const accessToken = response.data?.access_token;

    if (!accessToken) {
      throw new Error(`Zoho token refresh response missing access_token: ${JSON.stringify(response.data)}`);
    }

    cachedAccessToken = accessToken;
    tokenExpiresAt = now + (response.data.expires_in || 3600) * 1000 - 60000;

    console.log('Refresh successful');
    console.log(`Access token: ${accessToken.slice(0, 20)}`);
    return cachedAccessToken;
  } catch (error) {
    console.error('Failed to refresh Zoho access token:', error.response?.data || error.message);
    throw error;
  }
}

module.exports = { refreshZohoAccessToken };
