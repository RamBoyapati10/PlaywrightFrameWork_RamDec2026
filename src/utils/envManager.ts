import dotenv from 'dotenv';

dotenv.config();

export const env = {
  baseUrl: process.env.BASE_URL || 'https://automationexercise.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://automationexercise.com',
  testUserEmail: process.env.TEST_USER_EMAIL || '',
  testUserPassword: process.env.TEST_USER_PASSWORD || '',
  testUserName: process.env.TEST_USER_NAME || '',
  headless: process.env.HEADLESS !== 'false',
};

export function hasPrimaryCredentials(): boolean {
  return Boolean(env.testUserEmail && env.testUserPassword);
}
