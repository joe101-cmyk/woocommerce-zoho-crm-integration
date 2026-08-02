const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envPath = path.resolve(__dirname, '.env');

function ensureEnvFile() {
  if (!fs.existsSync(envPath)) {
    const defaultEnv = [
      'PORT=3001',
      'ZOHO_CLIENT_ID=',
      'ZOHO_CLIENT_SECRET=',
      'ZOHO_REFRESH_TOKEN=',
      '',
      'WC_URL=http://test.local',
      'WC_CONSUMER_KEY=',
      'WC_CONSUMER_SECRET=',
      '',
    ].join('\n');

    fs.writeFileSync(envPath, defaultEnv, 'utf8');
    console.log('Created .env file at project root');
  }
}

ensureEnvFile();

const dotenvResult = dotenv.config({ path: envPath });
if (dotenvResult.error) {
  console.error('Failed to load environment variables:', dotenvResult.error.message);
}

const express = require('express');
const integrationRoutes = require('./routes/integration.routes');

const app = express();
const PORT = process.env.PORT || 3000;

console.log('Environment loaded');
console.log(PORT);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'woocommerce-zoho-integration' });
});

app.use('/', integrationRoutes);

const preferredPorts = [Number.parseInt(PORT, 10) || 3000, 3001, 3002, 3003, 3004];

function startServer(portToUse) {
  const server = app.listen(portToUse, () => {
    console.log(`Server running on port ${portToUse}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      const nextPort = preferredPorts.find((candidate) => candidate !== portToUse);
      if (nextPort) {
        console.log(`Port ${portToUse} is busy. Trying ${nextPort} instead.`);
        startServer(nextPort);
      } else {
        console.error('Unable to start server because all candidate ports are busy.');
        process.exit(1);
      }
    } else {
      console.error('Server startup error:', error);
      process.exit(1);
    }
  });
}

startServer(preferredPorts[0]);
