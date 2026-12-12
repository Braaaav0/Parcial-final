import { test as base } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { LoginPage, type ToolshopUser } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';

type Fixtures = {
  user: ToolshopUser;
  loginPage: LoginPage;
  productPage: ProductPage;
  cartPage: CartPage;
  authenticated: void;
};

export const test = base.extend<Fixtures>({
  user: async ({}, use) => {
    const email = process.env.TOOLSHOP_EMAIL;
    const password = process.env.TOOLSHOP_PASSWORD;

    if (!email || !password) {
      throw new Error(
        'Set TOOLSHOP_EMAIL and TOOLSHOP_PASSWORD to a registered Toolshop account before running tests.',
      );
    }

    await use({ email, password });
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  authenticated: [
    async ({ loginPage, user }, use) => {
      await loginPage.signIn(user);
      await use();
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
