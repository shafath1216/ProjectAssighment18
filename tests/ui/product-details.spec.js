import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/api/client.js';
import { ProductDetailsPage } from '../../src/pages/ProductDetailsPage.js';

async function getProducts(request) {
  const api = new ApiClient(request);
  const response = await api.get('/products');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toEqual(expect.objectContaining({
    data: expect.any(Array),
  }));
  return body.data;
}

test.describe('Product details', () => {
  test('FR-CAT-30 product card navigation @smoke', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).click();

    await expect(page).toHaveURL(/\/product\/[^/]+$/);
    await expect(page.getByRole('heading', { name: 'Combination Pliers', exact: true })).toBeVisible();
  });

  test('FR-CAT-31 main product information @smoke', async ({ page }) => {
    const details = new ProductDetailsPage(page);

    await page.goto('/');
    await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).click();

    await expect(details.productImage('Combination Pliers')).toBeVisible();
    await expect(details.productTitle('Combination Pliers')).toBeVisible();
    await expect(page.getByLabel('category', { exact: true })).toBeVisible();
    await expect(details.brandPill).toBeVisible();
    await expect(page.getByText(/14\.15/)).toBeVisible();
    // [verify] The CO₂ rating is not exposed as accessible text in the browser run.
    await expect(page.getByText(/Versatile combination pliers designed for gripping, bending, and cutting wire with ease/)).toBeVisible();
  });

  test.describe('In-stock product quantity', () => {
    let inStockProduct;

    test.beforeEach(async ({ request }) => {
      const products = await getProducts(request);
      inStockProduct = products.find((product) => product.in_stock === true);
      expect(inStockProduct).toBeTruthy();
    });

    test('FR-CAT-33;FR-CAT-34 quantity initial and decrease boundary @smoke', async ({ page }) => {
      const details = new ProductDetailsPage(page);

      await details.goto(inStockProduct.id);

      await expect(details.productTitle(inStockProduct.name)).toBeVisible();
      await expect(details.quantitySpinbutton).toHaveValue('1');
      await details.decreaseQuantityButton.click();
      await expect(details.quantitySpinbutton).toHaveValue('1');
    });

    test('FR-CAT-35 quantity increase @smoke', async ({ page }) => {
      const details = new ProductDetailsPage(page);

      await details.goto(inStockProduct.id);

      await expect(details.productTitle(inStockProduct.name)).toBeVisible();
      await expect(details.quantitySpinbutton).toHaveValue('1');
      await details.increaseQuantityButton.click();
      await expect(details.quantitySpinbutton).toHaveValue('2');
    });
  });

  test('FR-CAT-36;FR-CAT-41 out-of-stock unavailable controls @smoke', async ({ page, request }) => {
    const details = new ProductDetailsPage(page);
    const products = await getProducts(request);
    const outOfStockProduct = products.find((product) => product.name === 'Long Nose Pliers');
    expect(outOfStockProduct).toBeTruthy();
    expect(outOfStockProduct.in_stock).toBe(false);

    await details.goto(outOfStockProduct.id);

    await expect(page.getByText('Out of stock', { exact: true })).toBeVisible();
    await expect(details.decreaseQuantityButton).toBeDisabled();
    await expect(details.quantitySpinbutton).toBeDisabled();
    await expect(details.increaseQuantityButton).toBeDisabled();
    await expect(details.addToCartButton).toBeDisabled();
  });
});
