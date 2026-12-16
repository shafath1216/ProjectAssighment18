import { BasePage } from './BasePage.js';

export class ContactPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstName = page.getByLabel('First name', { exact: false });
    this.lastName = page.getByLabel('Last name', { exact: false });
    this.emailAddress = page.getByLabel('Email address', { exact: false });
    this.subject = page.getByLabel('Subject', { exact: false });
    this.message = page.getByLabel('Message', { exact: false });
    this.attachment = page.getByLabel('Attachment', { exact: false });
    this.customerServiceOption = page.getByRole('option', { name: 'Customer service', exact: true });
    this.webmasterOption = page.getByRole('option', { name: 'Webmaster', exact: true });
    this.returnOption = page.getByRole('option', { name: 'Return', exact: true });
    this.paymentsOption = page.getByRole('option', { name: 'Payments', exact: true });
    this.warrantyOption = page.getByRole('option', { name: 'Warranty', exact: true });
    this.statusOfMyOrderOption = page.getByRole('option', { name: 'Status of my order', exact: true });
    this.sendButton = page.getByRole('button', { name: 'Send', exact: true });
    this.firstNameRequired = page.getByText('First name is required', { exact: true });
    this.lastNameRequired = page.getByText('Last name is required', { exact: true });
    this.emailRequired = page.getByText('Email is required', { exact: true });
    this.subjectRequired = page.getByText('Subject is required', { exact: true });
    this.messageRequired = page.getByText('Message is required', { exact: true });
  }

  async sendEmpty() {
    await this.sendButton.click();
  }
}
