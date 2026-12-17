const express = require('express');

const app = express();
app.use(express.json());

// Basic liveness/readiness endpoint for orchestration & uptime monitoring
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'saas-delivery-demo',
    version: process.env.APP_VERSION || 'dev'
  });
});

// Sample SaaS API endpoint
app.get('/api/v1/status', (req, res) => {
  res.status(200).json({
    environment: process.env.NODE_ENV || 'development',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

module.exports = app;
