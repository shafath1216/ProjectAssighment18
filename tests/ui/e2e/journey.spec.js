import { test, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { ApiClient, API_BASE_URL } from '../../../src/api/client.js';
import { CheckoutPage } from '../../../src/pages/CheckoutPage.js';
import { LoginPage } from '../../../src/pages/LoginPage.js';
import { ProductDetailsPage } from '../../../src/pages/ProductDetailsPage.js';

const cartStatePath = 'tests/ui/e2e/.cart-state.json';

test.describe('FR-AUTH-01;FR-CAT-30;FR-CHK-01;FR-CHK-06 authenticated journey', () => {
  test('E2E-JOURNEY log in, browse, add to cart, reach checkout, clean up @critical @known-defect', async ({ page, request }) => {
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;
    if (!email || !password) {
      throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD environment variables are required');
    }

    const api = new ApiClient(request);
    const productsResponse = await api.get('/products');
    expect(productsResponse.status()).toBe(200);
    const productsBody = await productsResponse.json();
    const product = productsBody.data.find((candidate) => candidate.in_stock === true);
    expect(product).toBeTruthy();

    let cartId;
    const productId = product.id;
    let authorization;

    try {
      await test.step('Log in with the team account', async () => {
        const tokenResponse = await api.post('/users/login', { email, password });
        expect(tokenResponse.status()).toBe(200);
        const tokenBody = await tokenResponse.json();
        expect(tokenBody.access_token).toBeTruthy();
        authorization = { Authorization: `Bearer ${tokenBody.access_token}` };

        const login = new LoginPage(page);
        await login.open();
        await login.login(email, password);
        await expect(page).not.toHaveURL(/\/auth\/login(?:[/?#]|$)/);
      });

      await test.step('Browse to the first in-stock product and add one item', async () => {
        const details = new ProductDetailsPage(page);
        const cartCreatedResponse = page.waitForResponse((response) => {
          const responseUrl = new URL(response.url());
          return response.request().method() === 'POST'
            && responseUrl.pathname === '/carts';
        });
        const itemAddedResponse = page.waitForResponse((response) => {
          const responseUrl = new URL(response.url());
          return response.request().method() === 'POST'
            && /^\/carts\/[^/]+$/.test(responseUrl.pathname);
        });

        await details.goto(product.id);
        await expect(details.productTitle(product.name)).toBeVisible();
        await details.quantitySpinbutton.fill('1');
        await details.addToCartButton.click();

        const createdCart = await cartCreatedResponse;
        expect(createdCart.status()).toBe(201);
        const cartBody = await createdCart.json();
        cartId = cartBody.id;
        expect(cartId).toBeTruthy();

        const itemAdded = await itemAddedResponse;
        expect(itemAdded.status()).toBe(200);
      });

      await test.step('Reach checkout and verify the stepper sequence', async () => {
        const checkout = new CheckoutPage(page);
        const labels = ['Cart', 'Sign in', 'Billing Address', 'Payment'];

        await page.goto('/checkout');
        await expect(checkout.cartStep).toBeVisible();
        await expect(checkout.signInStep).toBeVisible();
        await expect(checkout.billingAddressStep).toBeVisible();
        await expect(checkout.paymentStep).toBeVisible();

        const stepItems = await page.getByRole('listitem').allTextContents();
        const stepSequence = stepItems
          .map((text) => labels.find((label) => text.includes(label)))
          .filter(Boolean);
        expect(stepSequence).toEqual(labels);
      });
    } finally {
      if (cartId && productId) {
        const cleanupResponse = await request.delete(
          `${API_BASE_URL}/carts/${cartId}/product/${productId}`,
          { headers: authorization },
        );
        expect(cleanupResponse.status()).toBe(204);
        await writeFile(cartStatePath, JSON.stringify({ cartId, productId, productName: product.name }));
      }
    }
  });
});
