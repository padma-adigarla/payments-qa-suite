import { Page, Locator } from '@playwright/test';

// Page Object for the login page: all selectors live here, tests never repeat them.
export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  // Open the login page (baseURL comes from the Playwright config)
  async open() {
    await this.page.goto('/');
  }

  // Type the credentials and click Login. An empty string leaves the field blank.
  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
