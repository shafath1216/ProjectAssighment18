import { BasePage } from './BasePage.js';

export class CatalogPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByRole('searchbox');
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.handToolsLink = page.getByRole('link', { name: 'Hand Tools', exact: true });
    this.powerToolsLink = page.getByRole('link', { name: 'Power Tools', exact: true });
    this.otherToolsLink = page.getByRole('link', { name: 'Other', exact: true });
  }

  async open() {
    await this.page.goto('/');
  }

  async search(query) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async openHandTools() {
    await this.handToolsLink.click();
  }

  async openPowerTools() {
    await this.powerToolsLink.click();
  }

  async openOtherTools() {
    await this.otherToolsLink.click();
  }
}
