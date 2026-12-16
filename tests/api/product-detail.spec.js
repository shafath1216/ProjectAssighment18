import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/api/client.js';

function expectProductResponse(body) {
  expect(body).toEqual(expect.objectContaining({
    id: expect.any(String),
    name: expect.any(String),
    description: expect.any(String),
    price: expect.any(Number),
    is_location_offer: expect.any(Boolean),
    is_rental: expect.any(Boolean),
    in_stock: expect.any(Boolean),
    co2_rating: expect.any(String),
    is_eco_friendly: expect.any(Boolean),
  }));
}

async function getFirstProductId(api) {
  const response = await api.get('/products');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toEqual(expect.objectContaining({
    data: expect.any(Array),
  }));
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data[0]).toEqual(expect.objectContaining({
    id: expect.any(String),
  }));
  return body.data[0].id;
}

test.describe('Product detail API', () => {
  test('API-05;FR-CAT-30 product detail existing ID @critical', async ({ request }) => {
    const api = new ApiClient(request);
    const productId = await getFirstProductId(api);
    const response = await api.get(`/products/${productId}`);
    expect(response.status()).toBe(200);
    expectProductResponse(await response.json());
  });

  test('API-05 product detail unknown ID @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/products/nonexistent-product-id');
    expect(response.status()).toBe(404);
  });

  test('FR-CAT-38 related products for an existing product @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const productId = await getFirstProductId(api);
    const response = await api.get(`/products/${productId}/related`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual(expect.any(Array));
    for (const product of body) {
      expect(product).toEqual(expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        description: expect.any(String),
        price: expect.any(Number),
      }));
    }
  });
});
