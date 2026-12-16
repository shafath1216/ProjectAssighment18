import { test, expect } from '@playwright/test';

test.describe('Baseline', () => {
  test('FR-CAT-01 home page loads @smoke', async ({ page }) => {
    await page.goto('/');

    // Replace with an accessible name verified in the browser before committing.
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
  });
});