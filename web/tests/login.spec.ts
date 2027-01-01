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

// Negative cases: the system must refuse bad input with a clear message
test.describe('login - negative cases', () => {
  // Runs before each test in this group, so every test starts on the login page
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('wrong password shows an error and stays on the login page', async ({ page }) => {
    await page.getByTestId('username').fill(process.env.SAUCE_USER!);
    await page.getByTestId('password').fill('wrong_password');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('do not match any user');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('locked out user cannot log in', async ({ page }) => {
    await page.getByTestId('username').fill(process.env.LOCKED_USER!);
    await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD!);
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('empty username shows "Username is required"', async ({ page }) => {
    await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD!);
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('Username is required');
  });

  test('empty password shows "Password is required"', async ({ page }) => {
    await page.getByTestId('username').fill(process.env.SAUCE_USER!);
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('Password is required');
  });
});
