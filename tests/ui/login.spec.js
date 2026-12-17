import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import invalidLogin from '../data/login-invalid.json' with { type: 'json' };

test.describe('Login and registration', () => {
  test('FR-AUTH-02;FR-AUTH-03 empty login fields @smoke', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.loginButton.click();

    await expect(page.getByText('Email is required', { exact: true })).toBeVisible();
    await expect(page.getByText('Password is required', { exact: true })).toBeVisible();
  });

  test('FR-AUTH-08;FR-AUTH-09 login registration and recovery links @smoke', async ({ page }) => {
    const login = new LoginPage(page);

    await test.step('Open the registration route from login', async () => {
      await login.open();
      await page.getByRole('link', { name: 'Register your account', exact: true }).click();
      await expect(page).toHaveURL(/\/auth\/register$/);
    });

    await test.step('Open the recovery route from login', async () => {
      await login.open();
      await page.getByRole('link', { name: 'Forgot your Password?', exact: true }).click();
      await expect(page).toHaveURL(/\/auth\/forgot-password$/);
    });
  });

  test('FR-AUTH-11 password recovery empty email @smoke', async ({ page }) => {
    await page.goto('/auth/forgot-password');
    await page.getByRole('button', { name: 'Set New Password', exact: true }).click();

    await expect(page.getByText('Email is required', { exact: true })).toBeVisible();
  });

  test('FR-AUTH-04 invalid credentials reject without a token @critical', async ({ page }) => {
    const login = new LoginPage(page);
    const loginResponsePromise = page.waitForResponse((response) =>
      new URL(response.url()).pathname.endsWith('/users/login')
    );

    await test.step('Submit one invalid login attempt', async () => {
      await login.open();
      await login.login(invalidLogin.email, invalidLogin.password);
    });

    const loginResponse = await loginResponsePromise;
    const loginResponseBody = await loginResponse.json();

    await expect(page.getByText('Invalid email or password', { exact: true })).toBeVisible();
    expect(loginResponseBody).not.toHaveProperty('access_token');
  });
});
