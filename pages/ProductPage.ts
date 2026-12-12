import { expect, type Page } from '@playwright/test';

export type ProductName = 'Combination Pliers' | 'Pliers';

export class ProductPage {
  constructor(private readonly page: Page) {}

  async open(productName: ProductName): Promise<void> {
    await this.page.goto('/');

    const productLink =
      productName === 'Combination Pliers'
        ? this.page.getByRole('link', { name: /^Combination Pliers/ })
        : this.page.getByRole('link', { name: /^Pliers Compare Pliers/ });

    await productLink.click();
    await expect(
      this.page.getByRole('heading', { name: productName, level: 1 }),
    ).toBeVisible();
    await expect(this.page.getByAltText(productName)).toBeVisible();
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.page.getByRole('spinbutton', { name: 'Quantity' }).fill(String(quantity));
  }

  async addToCart(): Promise<void> {
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }
}
