const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Read configuration from environment variables (ConfigMap)
const appName = process.env.APP_NAME || 'Default App';
const environment = process.env.ENVIRONMENT || 'development';

// Read sensitive information from a file (Secret)
let api_key = 'NOT_SET';
try {
  api_key = require('fs').readFileSync('/etc/secret/api_key', 'utf8').trim();
} catch (err) {
  console.log('API Key file not found or unreadable:', err.message);
}

app.get('/', (req, res) => {
  res.send(`
    <h1>Hello from ${appName}!</h1>
    <p>Environment: ${environment}</p>
    <p>API Key: ${api_key}</p>
  `);
});

app.listen(port, () => {
  console.log(`${appName} app listening at http://localhost:${port}`);
});
