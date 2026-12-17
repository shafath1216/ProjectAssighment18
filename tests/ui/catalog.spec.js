import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/api/client.js';
import { CatalogPage } from '../../src/pages/CatalogPage.js';

test.describe('Product catalog', () => {
  test('FR-CAT-01;FR-CAT-28;FR-CAT-29 catalog card data @smoke', async ({ page, request }) => {
    const catalog = new CatalogPage(page);
    const api = new ApiClient(request);
    const response = await api.get('/products');
    expect(response.status()).toBe(200);
    const body = await response.json();
    const longNosePliers = body.data.find((product) => product.name === 'Long Nose Pliers');
    expect(longNosePliers).toBeTruthy();
    expect(longNosePliers.in_stock).toBe(false);

    await catalog.open();

    // The live page can leave blank card shells for several seconds, so allow up to 15 seconds for catalog data.
    await expect(page.getByRole('heading', { name: 'Combination Pliers', exact: true })).toBeVisible({ timeout: 15000 });
    await expect(page.getByText(/14\.15/)).toBeVisible();
    // [verify] CO₂ rating text is not exposed as accessible text in the catalog browser run.
    await expect(page.getByText('Long Nose Pliers', { exact: true })).toBeVisible();
    await expect(catalog.outOfStockFor('Long Nose Pliers')).toBeVisible();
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
    // The live page can render blank card shells first; wait for catalog data so its late initial response cannot overwrite search results.
    await expect(page.getByRole('heading', { name: 'Combination Pliers', exact: true })).toBeVisible({ timeout: 15000 });
    await page.getByRole('textbox').fill('nonexistentxyz999');
    await catalog.searchButton.click();

    await expect(page.getByRole('heading', { name: 'Searched for: nonexistentxyz999', exact: true })).toBeVisible();
    await expect(page.getByText("0 products found for 'nonexistentxyz999'", { exact: true })).toBeVisible();
    await expect(page.getByText('There are no products found.', { exact: true })).toBeVisible();
  });

  test('FR-CAT-16 clear search restores the catalog search state @regression', async ({ page }) => {
    const catalog = new CatalogPage(page);
    const searchedForMessage = page.getByText('Searched for: nonexistentxyz999', { exact: true });
    const noResultsMessage = page.getByText('There are no products found.', { exact: true });

    await test.step('Submit the no-results search', async () => {
      await catalog.open();
      // The live page can render blank card shells first; wait for catalog data so its late initial response cannot overwrite search results.
      await expect(page.getByRole('heading', { name: 'Combination Pliers', exact: true })).toBeVisible({ timeout: 15000 });
      await catalog.searchFor('nonexistentxyz999');
      await expect(searchedForMessage).toBeVisible();
      await expect(noResultsMessage).toBeVisible();
    });

    await test.step('Clear search and verify catalog restoration', async () => {
      await catalog.clearSearch();
      await expect(catalog.searchInput).toHaveValue('');
      await expect(searchedForMessage).not.toBeVisible();
      await expect(noResultsMessage).not.toBeVisible();
      await expect(catalog.productCardNameHeadings.first()).toBeVisible();
    });
  });

  test('FR-CAT-26 numbered and next pagination @regression', async ({ page }) => {
    const catalog = new CatalogPage(page);
    const pageNames = new Map();

    await test.step('Verify each numbered catalog page', async () => {
      await catalog.open();
      // The live page initially renders blank card headings; allow up to 15 seconds for page 1 names to populate.
      await expect(page.getByRole('heading', { name: 'Combination Pliers', exact: true })).toBeVisible({ timeout: 15000 });
      await expect.poll(() => catalog.productNames()).not.toEqual([]);
      const defaultNames = await catalog.productNames();
      let previousNames = defaultNames;

      for (const pageNumber of [1, 2, 3, 4, 5]) {
        await catalog.goToPage(pageNumber);
        await expect.poll(async () => {
          const names = await catalog.productNames();
          if (names.length === 0) {
            return false;
          }
          return pageNumber === 1
            ? JSON.stringify(names) === JSON.stringify(defaultNames)
            : JSON.stringify(names) !== JSON.stringify(previousNames);
        }, { timeout: 15000 }).toBe(true);

        previousNames = await catalog.productNames();
        pageNames.set(pageNumber, previousNames);
      }
    });

    await test.step('Verify Next displays the following page', async () => {
      await catalog.goToPage(1);
      await expect.poll(() => catalog.productNames(), { timeout: 15000 }).toEqual(pageNames.get(1));
      await catalog.nextPage();
      // Repeated runs left page 1 unchanged past the default 5-second poll; live Next reaches page 2, so allow 15 seconds.
      await expect.poll(() => catalog.productNames(), { timeout: 15000 }).toEqual(pageNames.get(2));
    });
  });
});
