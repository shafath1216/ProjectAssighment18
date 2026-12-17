import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('NFR-06 axe smoke: home page has no critical or serious violations @smoke @known-defect', async ({ page }) => {
  await page.goto('/');

  // NFR-06 thresholds are proposed [verify]
  const results = await new AxeBuilder({ page }).analyze();
  const seriousViolations = results.violations.filter((violation) => (
    violation.impact === 'critical' || violation.impact === 'serious'
  ));

  expect(seriousViolations).toEqual([]);
});
