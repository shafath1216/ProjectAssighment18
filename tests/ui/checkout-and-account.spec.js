import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../../src/pages/CheckoutPage.js';
import { AccountPage } from '../../src/pages/AccountPage.js';

test.describe('Checkout and account', () => {
  test('FR-CHK-01 checkout stepper order @smoke', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await page.goto('/checkout');

    const steps = page.getByRole('listitem');
    await expect(checkout.cartStep).toBeVisible();
    await expect(checkout.billingAddressStep).toBeVisible();
    await expect(checkout.paymentStep).toBeVisible();
    await expect(steps.nth(0)).toContainText('Cart');
    await expect(steps.nth(1)).toContainText('Sign in');
    await expect(steps.nth(2)).toContainText('Billing Address');
    await expect(steps.nth(3)).toContainText('Payment');
  });

  test.describe('Guest account routes', () => {
    // Guest test: must not inherit the signed-in storage state from auth setup.
    test.use({ storageState: { cookies: [], origins: [] } });

    test('FR-ACC-15 guest account routes redirect to login @smoke @known-defect', async ({ page }) => {
      const account = new AccountPage(page);

      await test.step('Navigate to the protected account routes', async () => {
        await account.goto();
        await expect(page).toHaveURL(/\/auth\/login$/);
        await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
        await expect(page.getByText('Sign in', { exact: true }).first()).toBeVisible();
        await expect(page.getByLabel('Email address', { exact: false })).toBeVisible();
        await expect(page.getByLabel('Password *', { exact: true })).toBeVisible();

        await account.goto('favorites');
        await expect(page).toHaveURL(/\/auth\/login$/);

        await account.goto('profile');
        await expect(page).toHaveURL(/\/auth\/login$/);

        await account.goto('invoices');
        await expect(page).toHaveURL(/\/auth\/login$/);

        await account.goto('messages');
        await expect(page).toHaveURL(/\/auth\/login$/);
      });

      await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
    });
  });
});
