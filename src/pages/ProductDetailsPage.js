import { BasePage } from './BasePage.js';

export class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.productTitle = (productName) => page.getByRole('heading', { name: productName, exact: true });
    this.price = page.getByText('$14.15', { exact: true });
    this.productImage = (productName) => page.getByRole('img', { name: productName, exact: true });
    this.categoryPill = page.getByText('Pliers', { exact: true });
    this.brandPill = page.getByText('ForgeFlex Tools', { exact: true });
    // [verify] no accessible name found in A7; description locator omitted
    this.quantitySpinbutton = page.getByRole('spinbutton', { name: 'Quantity', exact: true });
    this.decreaseQuantityButton = page.getByRole('button', { name: 'Decrease quantity', exact: true });
    this.increaseQuantityButton = page.getByRole('button', { name: 'Increase quantity', exact: true });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart', exact: true });
    this.addToFavouritesButton = page.getByRole('button', { name: 'Add to favourites', exact: true });
    this.compareButton = page.getByRole('button', { name: 'Compare', exact: true });
    this.specificationsTable = page.getByText('Specifications', { exact: true });
    this.relatedProductsSection = page.getByText('Related products', { exact: true });
  }

  async goto(productId) {
    await this.page.goto(`/product/${productId}`);
  }
}
