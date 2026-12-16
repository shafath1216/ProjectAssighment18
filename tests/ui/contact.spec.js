import { test, expect } from '@playwright/test';
import { ContactPage } from '../../src/pages/ContactPage.js';

test.describe('Contact form', () => {
  test('FR-CON-01;FR-CON-12 contact form controls @smoke', async ({ page }) => {
    const contact = new ContactPage(page);

    await page.goto('/contact');

    await expect(contact.firstName).toBeVisible();
    await expect(contact.lastName).toBeVisible();
    await expect(contact.emailAddress).toBeVisible();
    await expect(contact.subject).toBeVisible();
    await expect(contact.message).toBeVisible();
    await expect(contact.attachment).toBeVisible();
    await expect(contact.sendButton).toBeVisible();
  });

  test('FR-CON-02 subject options @regression', async ({ page }) => {
    const contact = new ContactPage(page);

    await page.goto('/contact');
    await contact.subject.click();

    await expect(contact.customerServiceOption).toHaveCount(1);
    await expect(contact.webmasterOption).toHaveCount(1);
    await expect(contact.returnOption).toHaveCount(1);
    await expect(contact.paymentsOption).toHaveCount(1);
    await expect(contact.warrantyOption).toHaveCount(1);
    await expect(contact.statusOfMyOrderOption).toHaveCount(1);
  });

  test('FR-CON-03;FR-CON-04;FR-CON-05;FR-CON-06;FR-CON-07 empty form required-field validation @smoke', async ({ page }) => {
    const contact = new ContactPage(page);

    await page.goto('/contact');
    await contact.sendEmpty();

    await expect(contact.firstNameRequired).toBeVisible();
    await expect(contact.lastNameRequired).toBeVisible();
    await expect(contact.emailRequired).toBeVisible();
    await expect(contact.subjectRequired).toBeVisible();
    await expect(contact.messageRequired).toBeVisible();
  });

  test('FR-CON-14 attachment file-rule text @regression', async ({ page }) => {
    const contact = new ContactPage(page);

    await page.goto('/contact');

    await expect(contact.attachment).toBeVisible();
    await expect(page.getByText('Only files with the txt extension are allowed, and files must be 0kb.', { exact: true })).toBeVisible();
  });
});
