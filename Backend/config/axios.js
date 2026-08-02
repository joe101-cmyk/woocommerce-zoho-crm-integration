require('dotenv').config();

const axios = require('axios');
const { refreshZohoAccessToken } = require('../utils/refreshToken');

const zohoApi = axios.create({
  baseURL: process.env.ZOHO_API_BASE_URL || 'https://www.zohoapis.com',
  timeout: 20000,
});

async function zohoRequest(method, url, data = null, config = {}) {
  let accessToken = await refreshZohoAccessToken();

  try {
    const response = await zohoApi.request({
      method,
      url,
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
        ...(config.headers || {}),
      },
      data,
      params: config.params,
    });

    return response.data;
  } catch (error) {
    const status = error.response?.status;

    if (status === 401) {
      accessToken = await refreshZohoAccessToken(true);
      const response = await zohoApi.request({
        method,
        url,
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          'Content-Type': 'application/json',
          ...(config.headers || {}),
        },
        data,
        params: config.params,
      });
      return response.data;
    }

    if (status === 403) {
      throw new Error('Forbidden: access denied by Zoho CRM');
    }

    if (status === 404) {
      throw new Error('Resource not found in Zoho CRM');
    }

    if (status === 429) {
      throw new Error('Too many requests to Zoho CRM');
    }

    if (status >= 500) {
      throw new Error('Zoho CRM service error');
    }

    throw error;
  }
}

module.exports = { zohoRequest };
