import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from './app.js';

test('health endpoint responds without database credentials', async () => {
  const response = await request(app).get('/api/health');
  assert.equal(response.status, 200);
  assert.equal(response.body.data, undefined);
  assert.equal(response.body.status, 'ok');
});
test('private routes require a JWT', async () => {
  const response = await request(app).get('/api/notices');
  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});
