
import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../app.js';

test('GET /api/health returns API status', async () => {
  const response = await request(app).get('/api/health');

  assert.equal(response.status, 200);
  assert.equal(response.body.status, 'ok');
});

test('Registration rejects missing fields', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.message, 'Validation failed');
});

test('Registration rejects invalid email', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Test User',
      email: 'invalid-email',
      password: 'password123'
    });

  assert.equal(response.status, 400);
});

test('Registration rejects short password', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Test User',
      email: 'test@example.com',
      password: '123'
    });

  assert.equal(response.status, 400);
});

test('Login rejects missing credentials', async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .send({});

  assert.equal(response.status, 400);
});

test('Protected profile rejects missing token', async () => {
  const response = await request(app)
    .get('/api/auth/me');

  assert.equal(response.status, 401);
});
test('Tasks API rejects requests without token', async () => {
  const response = await request(app).get('/api/tasks');
  assert.equal(response.status, 401);
});

test('Inventory API rejects requests without token', async () => {
  const response = await request(app).get('/api/inventory');
  assert.equal(response.status, 401);
});

test('Maintenance API rejects requests without token', async () => {
  const response = await request(app).get('/api/maintenance');
  assert.equal(response.status, 401);
});