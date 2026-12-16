import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/api/client.js';
import catalog from '../data/api-catalog.json' with { type: 'json' };

function expectPaginatedProductResponse(body) {
  expect(body).toEqual(expect.objectContaining({
    current_page: expect.any(Number),
    data: expect.any(Array),
    last_page: expect.any(Number),
    per_page: expect.any(Number),
    total: expect.any(Number),
  }));
  for (const product of body.data) {
    expect(product).toEqual(expect.objectContaining({
      id: expect.any(String),
      name: expect.any(String),
      description: expect.any(String),
      price: expect.any(Number),
    }));
  }
}

test.describe('Product search API', () => {
  test('FR-CAT-15 product search exact name @critical', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products/search${catalog.search.exact}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    expect(body.data.some((product) => product.name === catalog.searchNames.exact)).toBe(true);
  });

  test('FR-CAT-15 product search partial name @critical', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products/search${catalog.search.partial}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    for (const product of body.data) {
      expect(product.name).toContain(catalog.searchNames.partial);
    }
  });

  test('FR-CAT-15 product search no-match query shape @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products/search${catalog.search.noMatch}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('FR-CAT-15 product search second page @critical', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products/search${catalog.search.secondPage}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    expect(body.current_page).toBe(2);
  });
});
