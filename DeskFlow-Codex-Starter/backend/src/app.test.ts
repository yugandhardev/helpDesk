import assert from 'node:assert/strict';
import { test } from 'node:test';

import request from 'supertest';

import { createApp } from './app.js';

test('liveness remains available when the database is disconnected', async () => {
  const app = createApp(() => false);

  await request(app).get('/api/v1/health').expect(200);
  const response = await request(app).get('/api/v1/ready').expect(503);
  assert.equal(response.body.code, 'DATABASE_UNAVAILABLE');
});

test('readiness succeeds with an active connection', async () => {
  await request(createApp(() => true))
    .get('/api/v1/ready')
    .expect(200);
});

test('unknown paths and unexpected exceptions return safe responses', async () => {
  const app = createApp(() => {
    throw new Error('private connection details');
  });

  await request(app).get('/api/v1/missing').expect(404);
  const response = await request(app).get('/api/v1/ready').expect(500);
  assert.deepEqual(response.body, {
    success: false,
    code: 'INTERNAL_ERROR',
    message: 'An unexpected error occurred.',
  });
});
