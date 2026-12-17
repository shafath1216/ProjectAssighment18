import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/api/client.js';
import catalog from '../data/api-catalog.json' with { type: 'json' };

function expectPaginatedProductResponse(body) {
  expect(body).toBeTruthy();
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
      is_location_offer: expect.any(Boolean),
      is_rental: expect.any(Boolean),
      in_stock: expect.any(Boolean),
      co2_rating: expect.any(String),
      is_eco_friendly: expect.any(Boolean),
    }));
  }
}

test.describe('Product catalog API', () => {
  test('API-04;FR-CAT-01 product list default response @critical', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc098}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-22 product list by brand identifier @regression', async ({ request }) => {
    // [verify] The identifier-to-brand mapping is not documented.
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc099}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-18 product list by category identifier @regression @flaky-risk', async ({ request }) => {
    // [verify] The identifier-to-category mapping is not documented.
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc100}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-04 product list rental flag true @regression', async ({ request }) => {
    // [verify] Accepted string values are not enumerated.
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc101}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-04 product list rental flag false @regression', async ({ request }) => {
    // [verify] Accepted string values are not enumerated.
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc102}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04 product list documented price range @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc103}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-13;FR-CAT-14 product list default price range @critical', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc104}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-12 product list price-control bounds @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc105}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-05 product list sort name asc @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc106}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    const names = body.data.map((product) => product.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  test('API-04;FR-CAT-06 product list sort name desc @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc107}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    const names = body.data.map((product) => product.name);
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('API-04;FR-CAT-07 product list sort price desc @regression @known-defect', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc108}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    const prices = body.data.map((product) => product.price);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('API-04;FR-CAT-08 product list sort price asc @regression @known-defect', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc109}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    const prices = body.data.map((product) => product.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('API-04;FR-CAT-26 product list first page @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc110}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    expect(body.current_page).toBe(1);
  });

  test('API-04;FR-CAT-26 product list second page @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc111}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPaginatedProductResponse(body);
    expect(body.current_page).toBe(2);
  });

  test('API-04;FR-CAT-22 product list brand plus name sort @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc112}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-18 product list category plus price sort @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc113}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-04;FR-CAT-26 product list rental plus page @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc114}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-26 product list price range plus page @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc115}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-18;FR-CAT-22 product list brand and category IDs @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc116}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });

  test('API-04;FR-CAT-04;FR-CAT-08;FR-CAT-26 product list rental, sort and page @regression @known-defect', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get(`/products${catalog.productListQueries.tc117}`);
    expect(response.status()).toBe(200);
    expectPaginatedProductResponse(await response.json());
  });
});
