import { BasePage } from './BasePage.js';

export class AccountPage extends BasePage {
  constructor(page) {
    super(page);
    this.favoritesLink = page.getByRole('link', { name: 'Favorites', exact: true });
    this.profileLink = page.getByRole('link', { name: 'Profile', exact: true });
    this.invoicesLink = page.getByRole('link', { name: 'Invoices', exact: true });
    this.messagesLink = page.getByRole('link', { name: 'Messages', exact: true });
  }

  async goto(path) {
    await this.page.goto(path ? `/account/${path}` : '/account');
  }
}
