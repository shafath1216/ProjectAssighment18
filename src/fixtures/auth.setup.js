import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

setup('authenticate', async ({ page }) => {
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;

  if (!email) {
    throw new Error('TEST_USER_EMAIL environment variable is required');
  }

  if (!password) {
    throw new Error('TEST_USER_PASSWORD environment variable is required');
  }

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(email, password);
  await expect(page).not.toHaveURL(/\/auth\/login(?:[/?#]|$)/);

  await page.context().storageState({ path: 'storage-state.json' });
});
