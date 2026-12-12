import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  private get itemRows(): Locator {
    return this.page.getByRole('row').filter({
      has: this.page.getByRole('spinbutton'),
    });
  }

  async clear(): Promise<void> {
    await this.page.goto('/checkout');

    while ((await this.itemRows.count()) > 0) {
      const row = this.itemRows.first();
      await row.getByRole('img').last().click();
      await row.waitFor({ state: 'detached' });
    }
  }

  async open(): Promise<void> {
    await this.page.getByRole('link', { name: /cart/i }).click();
  }

  rowFor(productName: 'Combination Pliers' | 'Pliers'): Locator {
    return this.itemRows.filter({
      has: this.page.getByRole('cell', { name: productName, exact: true }),
    });
  }

  totalRow(): Locator {
    return this.page.getByRole('row').filter({ hasText: /^Total \$[\d.]+$/ });
  }

  cartIndicator(): Locator {
    return this.page.getByRole('link', { name: /cart/i });
  }
}
