import { expect, type Page } from '@playwright/test';

export type ToolshopUser = {
  email: string;
  password: string;
};

export class LoginPage {
  constructor(private readonly page: Page) {}

  async signIn(user: ToolshopUser): Promise<void> {
    await this.page.goto('/auth/login');
    await this.page.getByLabel('Email address *').fill(user.email);
    await this.page.getByLabel('Password *').fill(user.password);
    await this.page.getByRole('button', { name: 'Login' }).click();
    await expect(this.page).not.toHaveURL(/\/auth\/login/);
  }
}
