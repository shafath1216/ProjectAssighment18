import { test, expect } from '@playwright/test';
import { CatalogPage } from '../../src/pages/CatalogPage.js';

test.describe('Product catalog', () => {
  test('FR-CAT-03 Special Tools navigation @regression', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.open();
    await page.getByRole('button', { name: 'Categories', exact: true }).click();
    await page.getByRole('link', { name: 'Special Tools', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Category: Special Tools', exact: true })).toBeVisible();
    await expect(page.getByText('There are no products found.', { exact: true })).toBeVisible();
  });

  test('FR-CAT-04 Rentals listing @smoke', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.open();
    await page.getByRole('button', { name: 'Categories', exact: true }).click();
    await page.getByRole('link', { name: 'Rentals', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Excavator', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Bulldozer', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Crane', exact: true })).toBeVisible();
  });

  test('FR-CAT-12 price range boundaries @regression', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.open();
    await catalog.priceRangeMinSlider.press('Home');
    await expect(catalog.priceRangeMinSlider).toHaveAttribute('aria-valuenow', '0');
    await catalog.priceRangeMaxSlider.press('End');
    await expect(catalog.priceRangeMaxSlider).toHaveAttribute('aria-valuenow', '200');
  });

  test('FR-CAT-05;FR-CAT-06 ascending and descending name sort @regression', async ({ page }) => {
    const catalog = new CatalogPage(page);

    // [verify: name sort observations are not recorded in docs/evidence/a7-results.md]
    await test.step('Verify ascending name order', async () => {
      await catalog.open();
      await catalog.sortBy('Name (A - Z)');
      await expect.poll(async () => {
        const names = await catalog.productNames();
        return names.length > 0 && names.every((name, index) =>
          index === names.length - 1 || name.localeCompare(names[index + 1]) <= 0
        );
      }).toBe(true);
    });

    await test.step('Verify descending name order', async () => {
      await catalog.sortBy('Name (Z - A)');
      await expect.poll(async () => {
        const names = await catalog.productNames();
        return names.length > 0 && names.every((name, index) =>
          index === names.length - 1 || name.localeCompare(names[index + 1]) >= 0
        );
      }).toBe(true);
    });
  });

  test('FR-CAT-07;FR-CAT-08 descending and ascending price sort @regression @flaky-risk', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await test.step('Verify non-increasing prices for high-low sort', async () => {
      await catalog.open();
      await catalog.sortBy('Price (High - Low)');
      await expect.poll(async () => {
        const prices = await catalog.productPrices();
        return prices.length > 0 && prices.every((price, index) =>
          index === prices.length - 1 || price >= prices[index + 1]
        );
      }).toBe(true);
    });

    await test.step('Verify non-decreasing prices for low-high sort', async () => {
      await catalog.sortBy('Price (Low - High)');
      await expect.poll(async () => {
        const prices = await catalog.productPrices();
        return prices.length > 0 && prices.every((price, index) =>
          index === prices.length - 1 || price <= prices[index + 1]
        );
      }).toBe(true);
    });
  });

  test('FR-CAT-11 blank sort restores the default product order @regression @flaky-risk', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await test.step('Open the catalog and capture default order', async () => {
      await catalog.open();
      await expect.poll(async () => {
        const names = await catalog.productNames();
        return names.length > 0 && names.every((name) => name.length > 0);
      }).toBe(true);
    });
    const defaultOrder = await catalog.productNames();

    await test.step('Restore the blank sort option', async () => {
      await catalog.sortBy('Name (A - Z)');
      await catalog.sortBy('');
      await expect.poll(() => catalog.productNames()).toEqual(defaultOrder);
    });
  });

});
