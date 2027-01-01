import { test, expect } from '@playwright/test';

test('standard user can log in and see the products page', async ({ page }) => {
  // 1. Open the site (baseURL comes from .env)
  await page.goto('/');

  // 2. Type the username and password (values come from .env, not hardcoded)
  await page.getByTestId('username').fill(process.env.SAUCE_USER!);
  await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD!);

  // 3. Click the Login button
  await page.getByTestId('login-button').click();

  // 4. Check we landed on the products page
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});
