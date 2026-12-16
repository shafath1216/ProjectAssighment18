import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/api/client.js';
import catalog from '../data/api-catalog.json' with { type: 'json' };

test.describe('Catalog filters API', () => {
  test('FR-CAT-02;FR-CAT-18;FR-CAT-19;FR-CAT-20 category list for navigation and filters @critical', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/categories');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual(expect.any(Array));
    for (const category of body) {
      expect(category).toEqual(expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        slug: expect.any(String),
      }));
    }
    const names = body.map((category) => category.name);
    for (const name of catalog.categoryNames) {
      expect(names).toContain(name);
    }
  });

  test('FR-CAT-22;FR-CAT-23 brand list for catalog filters @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/brands');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual(expect.any(Array));
    for (const brand of body) {
      expect(brand).toEqual(expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        slug: expect.any(String),
      }));
    }
    const names = body.map((brand) => brand.name);
    for (const name of catalog.brandNames) {
      expect(names).toContain(name);
    }
  });
});
