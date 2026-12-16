import { test, expect } from '@playwright/test';
import { CatalogPage } from '../../src/pages/CatalogPage.js';

test.describe('Product catalog', () => {
  test('FR-CAT-01;FR-CAT-28;FR-CAT-29 catalog card data @smoke', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.open();

    await expect(page.getByRole('heading', { name: 'Combination Pliers', exact: true })).toBeVisible();
    await expect(page.getByText(/14\.15/)).toBeVisible();
    // [verify] CO₂ rating text is not exposed as accessible text in the catalog browser run.
    await expect(page.getByText('Long Nose Pliers', { exact: true })).toBeVisible();
    await expect(page.getByText('Out of stock', { exact: true })).toBeVisible();
  });

  test('FR-CAT-02 main category navigation @smoke', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.open();
    await page.getByRole('button', { name: 'Categories', exact: true }).click();
    await catalog.openHandTools();

    // [verify] Hand Tools is confirmed; Power Tools and Other navigation are not confirmed.
    await expect(page).toHaveURL(/\/category\/hand-tools$/);
  });

  test('FR-CAT-13;FR-CAT-14 default price range @critical', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.open();

    // [verify] The visible selected range is confirmed as 1 - 100; boundary-price filtering is not confirmed.
    await expect(catalog.priceRangeMinSlider).toHaveAttribute('aria-valuenow', '1');
    await expect(catalog.priceRangeMaxSlider).toHaveAttribute('aria-valuenow', '100');
  });

  test('FR-CAT-15 search matching products @smoke', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.open();
    await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).waitFor({ state: 'visible' });
    const searchTerm = await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).textContent();
    await page.getByRole('textbox').fill(searchTerm);
    await catalog.searchButton.click();

    await expect(page.getByRole('heading').filter({ hasText: searchTerm }).first()).toBeVisible();
  });

  test('FR-CAT-17 no-results search state @smoke', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.open();
    await page.getByRole('textbox').fill('nonexistentxyz999');
    await catalog.searchButton.click();

    await expect(page.getByRole('heading', { name: 'Searched for: nonexistentxyz999', exact: true })).toBeVisible();
    await expect(page.getByText("0 products found for 'nonexistentxyz999'", { exact: true })).toBeVisible();
    await expect(page.getByText('There are no products found.', { exact: true })).toBeVisible();
  });
});
