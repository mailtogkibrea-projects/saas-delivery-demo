const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

test('GET /health returns 200 and ok status', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'saas-delivery-demo');
  } finally {
    server.close();
  }
});

test('GET /api/v1/status returns environment and uptime', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v1/status`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(typeof body.uptimeSeconds, 'number');
  } finally {
    server.close();
  }
});
