import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/api/client.js';
import invalidLogin from '../data/login-invalid.json' with { type: 'json' };

test.describe('Authentication API', () => {
  test('FR-AUTH-04 invalid login response @critical', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.post('/users/login', {
      email: invalidLogin.email,
      password: invalidLogin.password,
    });
    expect(response.status()).toBe(401);
    const body = await response.json();
    expect(body).not.toHaveProperty('access_token');
  });
});
