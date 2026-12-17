import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '../../src/pages/ProductDetailsPage.js';

test.describe('Product details', () => {
  test('FR-CAT-32 specifications table @regression', async ({ page }) => {
    const details = new ProductDetailsPage(page);

    await page.goto('/');
    await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).click();

    await expect(details.specificationsTable).toBeVisible();
    for (const key of ['Handle Material', 'Length', 'Material', 'Warranty', 'Weight']) {
      const row = page.getByRole('row', { name: new RegExp(`^${key}(?:\\s|$)`) });
      await expect(row).toBeVisible();
      await expect(row.getByRole('cell')).toHaveCount(2);
    }
  });

  test('FR-CAT-37 out-of-stock social controls remain enabled @regression', async ({ page }) => {
    const details = new ProductDetailsPage(page);

    await page.goto('/');
    await page.getByRole('heading', { name: 'Long Nose Pliers', exact: true }).click();

    await expect(page.getByText('Out of stock', { exact: true })).toBeVisible();
    await expect(details.addToFavouritesButton).toBeEnabled();
    await expect(details.compareButton).toBeEnabled();
    await expect(details.quantitySpinbutton).toBeDisabled();
    await expect(details.addToCartButton).toBeDisabled();
  });

  test('FR-CAT-38 related products @regression', async ({ page }) => {
    const details = new ProductDetailsPage(page);

    await page.goto('/');
    await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).click();

    await expect(details.relatedProductsSection).toBeVisible();
    await expect(page.getByRole('link', { name: 'More information', exact: true })).toHaveCount(4);
  });
});
