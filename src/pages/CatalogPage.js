import { BasePage } from './BasePage.js';

export class CatalogPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByRole('textbox', { name: 'Search', exact: true });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.clearSearchButton = page.getByRole('button', { name: 'X', exact: true });
    this.sortSelect = page.getByRole('combobox', { name: 'sort', exact: true });
    this.handToolsCheckbox = page.getByRole('checkbox', { name: 'Hand Tools', exact: true });
    this.powerToolsCheckbox = page.getByRole('checkbox', { name: 'Power Tools', exact: true });
    this.otherCheckbox = page.getByRole('checkbox', { name: 'Other', exact: true });
    this.forgeFlexToolsCheckbox = page.getByRole('checkbox', { name: 'ForgeFlex Tools', exact: true });
    this.mightyCraftHardwareCheckbox = page.getByRole('checkbox', { name: 'MightyCraft Hardware', exact: true });
    this.previousPageButton = page.getByRole('button', { name: 'Previous', exact: true });
    this.nextPageButton = page.getByRole('button', { name: 'Next', exact: true });
    this.pageButtons = {
      1: page.getByRole('button', { name: 'Page-1', exact: true }),
      2: page.getByRole('button', { name: 'Page-2', exact: true }),
      3: page.getByRole('button', { name: 'Page-3', exact: true }),
      4: page.getByRole('button', { name: 'Page-4', exact: true }),
      5: page.getByRole('button', { name: 'Page-5', exact: true }),
    };
    this.handToolsLink = page.getByRole('link', { name: 'Hand Tools', exact: true });
    this.powerToolsLink = page.getByRole('link', { name: 'Power Tools', exact: true });
    this.otherToolsLink = page.getByRole('link', { name: 'Other', exact: true });
    this.productCardNameHeadings = page.getByRole('heading', { level: 5 });
    // [verify] Category text is not present on the first-page cards; productCategories omitted.
    // [verify] Brand text is not present on the first-page cards; productBrands omitted.
    this.productCardPrices = page.getByText(/\$\d+\.\d{2}/);
    this.productCardCo2Ratings = page.getByText(/CO\u2082:/);
    this.outOfStockLabel = page.getByText('Out of stock', { exact: true });
    this.priceRangeMinSlider = page.getByRole('slider', { name: 'ngx-slider', exact: true });
    this.priceRangeMaxSlider = page.getByRole('slider', { name: 'ngx-slider-max', exact: true });
    this.categoryCheckboxes = {
      'Hand Tools': this.handToolsCheckbox,
      'Power Tools': this.powerToolsCheckbox,
      Other: this.otherCheckbox,
    };
    this.brandCheckboxes = {
      'ForgeFlex Tools': this.forgeFlexToolsCheckbox,
      'MightyCraft Hardware': this.mightyCraftHardwareCheckbox,
    };
  }

  async open() {
    await this.page.goto('/');
  }

  async search(query) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async searchFor(term) {
    await this.search(term);
  }

  async clearSearch() {
    await this.clearSearchButton.click();
  }

  async sortBy(optionLabel) {
    await this.sortSelect.selectOption({ label: optionLabel });
  }

  async selectCategory(name) {
    const checkbox = this.categoryCheckboxes[name];
    if (!checkbox) {
      throw new Error(`Unsupported category filter label: ${name}`);
    }
    await checkbox.check();
  }

  async selectBrand(name) {
    const checkbox = this.brandCheckboxes[name];
    if (!checkbox) {
      throw new Error(`Unsupported brand filter label: ${name}`);
    }
    await checkbox.check();
  }

  async goToPage(n) {
    const pageButton = this.pageButtons[n];
    if (!pageButton) {
      throw new Error(`Unsupported page number: ${n}`);
    }
    await pageButton.click();
  }

  async nextPage() {
    await this.nextPageButton.click();
  }

  async previousPage() {
    await this.previousPageButton.click();
  }

  async productPrices() {
    const prices = [];
    for (const price of await this.productCardPrices.all()) {
      if (await price.isVisible()) {
        prices.push(Number((await price.innerText()).replace('$', '').trim()));
      }
    }
    return prices;
  }

  async productNames() {
    const names = [];
    for (const heading of await this.productCardNameHeadings.all()) {
      if (await heading.isVisible()) {
        names.push((await heading.innerText()).trim());
      }
    }
    return names;
  }

  // Both out-of-stock labels have identical text, so scope the locator to the named product card.
  outOfStockFor(productName) {
    const productCard = this.page.getByRole('link').filter({
      has: this.page.getByRole('heading', { name: productName, exact: true }),
    });
    return productCard.getByText('Out of stock', { exact: true });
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
