import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '../../src/pages/ProductDetailsPage.js';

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

    await expect(details.productImage).toBeVisible();
    await expect(details.productTitle).toBeVisible();
    await expect(page.getByLabel('category', { exact: true })).toBeVisible();
    await expect(details.brandPill).toBeVisible();
    await expect(page.getByText(/14\.15/)).toBeVisible();
    // [verify] The CO₂ rating is not exposed as accessible text in the browser run.
    await expect(page.getByText(/Versatile combination pliers designed for gripping, bending, and cutting wire with ease/)).toBeVisible();
  });

  test('FR-CAT-33;FR-CAT-34 quantity initial and decrease boundary @smoke', async ({ page }) => {
    const details = new ProductDetailsPage(page);

    await page.goto('/');
    await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).click();

    await expect(details.quantitySpinbutton).toHaveValue('1');
    await details.decreaseQuantityButton.click();
    await expect(details.quantitySpinbutton).toHaveValue('1');
  });

  test('FR-CAT-35 quantity increase @smoke', async ({ page }) => {
    const details = new ProductDetailsPage(page);

    await page.goto('/');
    await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).click();

    await expect(details.quantitySpinbutton).toHaveValue('1');
    await details.increaseQuantityButton.click();
    await expect(details.quantitySpinbutton).toHaveValue('2');
  });

  test('FR-CAT-36;FR-CAT-41 out-of-stock unavailable controls @smoke', async ({ page }) => {
    const details = new ProductDetailsPage(page);

    await page.goto('/');
    await page.getByRole('heading', { name: 'Long Nose Pliers', exact: true }).click();

    await expect(page.getByText('Out of stock', { exact: true })).toBeVisible();
    await expect(details.decreaseQuantityButton).toBeDisabled();
    await expect(details.quantitySpinbutton).toBeDisabled();
    await expect(details.increaseQuantityButton).toBeDisabled();
    await expect(details.addToCartButton).toBeDisabled();
  });
});
