import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load BASE_URL and other settings from the .env file
dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL,
    // saucedemo marks elements with data-test (Playwright's default is data-testid)
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
