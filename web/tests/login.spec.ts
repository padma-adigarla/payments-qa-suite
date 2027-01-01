import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('standard user can log in and see the products page', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(process.env.SAUCE_USER!, process.env.SAUCE_PASSWORD!);

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

// Negative cases: the system must refuse bad input with a clear message
test.describe('login - negative cases', () => {
  let loginPage: LoginPage;

  // Runs before each test in this group, so every test starts on the login page
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('wrong password shows an error and stays on the login page', async ({ page }) => {
    await loginPage.login(process.env.SAUCE_USER!, 'wrong_password');

    await expect(loginPage.error).toContainText('do not match any user');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('locked out user cannot log in', async ({ page }) => {
    await loginPage.login(process.env.LOCKED_USER!, process.env.SAUCE_PASSWORD!);

    await expect(loginPage.error).toContainText('locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('empty username shows "Username is required"', async () => {
    await loginPage.login('', process.env.SAUCE_PASSWORD!);

    await expect(loginPage.error).toContainText('Username is required');
  });

  test('empty password shows "Password is required"', async () => {
    await loginPage.login(process.env.SAUCE_USER!, '');

    await expect(loginPage.error).toContainText('Password is required');
  });
});
