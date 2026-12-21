import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';

dotenv.config();

const testDir = defineBddConfig({
  paths: ['features/**/*.feature'],
  require: ['src/steps/**/*.ts', 'src/fixtures/customFixtures.ts'],
  outputDir: '.features-gen',
});

const isCI = !!process.env.CI;

export default defineConfig({
  testDir,
  outputDir: 'test-results',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 2 : 2,
  reporter: [['html', { outputFolder: 'reports/html', open: 'never' }], ['list']],
  use: {
    baseURL: process.env.BASE_URL || 'https://automationexercise.com',
    headless: process.env.HEADLESS !== 'false',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    navigationTimeout: 60_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
