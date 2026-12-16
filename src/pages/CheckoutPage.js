import { BasePage } from './BasePage.js';

export class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartStep = page.getByText('Cart', { exact: true });
    this.signInStep = page.getByText('Sign in', { exact: true });
    this.billingAddressStep = page.getByText('Billing Address', { exact: true });
    this.paymentStep = page.getByText('Payment', { exact: true });
    this.signInTab = page.getByRole('tab', { name: 'Sign in', exact: true });
    this.signInEmail = page.getByLabel('Email address', { exact: false });
    this.signInPassword = page.getByLabel('Password', { exact: false });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
  }
}
