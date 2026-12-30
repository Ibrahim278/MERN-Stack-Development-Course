require('dotenv').config();

const express = require('express');

const app = express();
const DEFAULT_PORT = 3000;
const port = process.env.PORT === undefined ? DEFAULT_PORT : Number(process.env.PORT);
const appName = process.env.APP_NAME || 'Environment Variables Lesson';
const nodeEnv = process.env.NODE_ENV || 'development';

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
}

app.get('/', (req, res) => {
    res.json({
        message: `Welcome to ${appName}.`,
        environment: nodeEnv,
    });
});

app.get('/config', (req, res) => {
    res.json({
        appName,
        environment: nodeEnv,
        port,
    });
});

app.listen(port, () => {
    console.log(`${appName} is running on http://localhost:${port}`);
});
