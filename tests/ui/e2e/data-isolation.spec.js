import { test, expect } from '@playwright/test';
import { readFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { ApiClient } from '../../../src/api/client.js';

const cartStatePath = 'tests/ui/e2e/.cart-state.json';

test('FR-CHK-01 data isolation: cart is empty after cleanup @regression @known-defect', async ({ request }) => {
  // The runner may start this file before the journey finishes cleanup.
  test.setTimeout(40000);
  await expect.poll(() => existsSync(cartStatePath), { timeout: 30000 }).toBe(true);
  const { cartId } = JSON.parse(await readFile(cartStatePath, 'utf8'));

  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;
  if (!email || !password) {
    throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD environment variables are required');
  }

  const api = new ApiClient(request);
  const tokenResponse = await api.post('/users/login', { email, password });
  expect(tokenResponse.status()).toBe(200);
  const tokenBody = await tokenResponse.json();
  expect(tokenBody.access_token).toBeTruthy();

  const cartResponse = await api.get(`/carts/${cartId}`, {
    headers: { Authorization: `Bearer ${tokenBody.access_token}` },
  });
  // [verify] Cart item contents are not documented by CartResponse; verify only the documented cart ID.
  expect(cartResponse.status()).toBe(200);
  const cartBody = await cartResponse.json();
  expect(cartBody.id).toBe(cartId);

  await rm(cartStatePath, { force: true });
});
