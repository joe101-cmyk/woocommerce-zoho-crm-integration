# WooCommerce to Zoho CRM Integration

This project provides a production-ready Node.js integration between WooCommerce and Zoho CRM. It synchronizes WooCommerce orders into Zoho CRM as Contacts and Deals.

## Features

- Automatically refreshes Zoho OAuth access tokens using the refresh token
- Fetches WooCommerce orders from the WooCommerce REST API
- Maps WooCommerce order data into Zoho CRM Contact and Deal payloads
- Searches existing Zoho Contacts by email
- Creates new Contacts when none exist
- Creates Deals associated with the Contact
- Exposes Express endpoints for syncing the latest, all, or a specific WooCommerce order
- Includes structured error handling for common API failures

## Installation

1. Clone the project.
2. Install dependencies:

```bash
npm install
```

3. Copy the environment sample file and configure your credentials:

```bash
cp .env.example .env
```

## Environment Variables

Create a `.env` file with the following values:

```env
ZOHO_CLIENT_ID=
ZOHO_CLIENT_SECRET=
ZOHO_REFRESH_TOKEN=

WC_URL=
WC_CONSUMER_KEY=
WC_CONSUMER_SECRET=

PORT=3000
```

## Project Structure

```text
project/
├── package.json
├── .env.example
├── server.js
├── README.md
├── config/
│   └── axios.js
├── services/
│   ├── zoho.service.js
│   └── woocommerce.service.js
├── controllers/
│   └── integration.controller.js
├── routes/
│   └── integration.routes.js
├── utils/
│   └── refreshToken.js
└── helpers/
    └── mapper.js
```

## API Endpoints

- `GET /sync/latest-order` – Sync the latest WooCommerce order to Zoho
- `GET /sync/all-orders` – Sync all WooCommerce orders to Zoho
- `POST /sync/order/:id` – Sync a specific WooCommerce order to Zoho
- `GET /health` – Health check endpoint

## How OAuth Works

The app uses the Zoho OAuth 2.0 refresh token flow:

1. The refresh token is stored in the environment variables.
2. The application exchanges the refresh token for a new access token at the Zoho OAuth endpoint.
3. The access token is cached in memory and reused until expiration.
4. If a request returns `401`, the app refreshes the token and retries the request automatically.

## How WooCommerce Authentication Works

WooCommerce REST API requests are authenticated using HTTP Basic Auth:

- Consumer Key is used as the username
- Consumer Secret is used as the password

The app sends these credentials with each request to the WooCommerce API.

## How to Run

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## Notes

- The app uses async/await throughout.
- Logging is included for token refresh, fetches, contact creation, deal creation, and sync completion.
- Error handling is implemented for `401`, `403`, `404`, `429`, and `500` responses.
