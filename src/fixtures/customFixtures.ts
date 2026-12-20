import { test as base } from 'playwright-bdd';
import { ApiClient } from '../api/ApiClient';
import { ProductsApi } from '../api/ProductsApi';
import { BrandsApi } from '../api/BrandsApi';
import { AuthenticationApi } from '../api/AuthenticationApi';
import { UsersApi } from '../api/UsersApi';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ContactPage } from '../pages/ContactPage';
import { env } from '../utils/envManager';

type Fixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  registrationPage: RegistrationPage;
  productsPage: ProductsPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  contactPage: ContactPage;
  apiClient: ApiClient;
  productsApi: ProductsApi;
  brandsApi: BrandsApi;
  authenticationApi: AuthenticationApi;
  usersApi: UsersApi;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  registrationPage: async ({ page }, use) => use(new RegistrationPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  productDetailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  contactPage: async ({ page }, use) => use(new ContactPage(page)),
  apiClient: async ({}, use) => {
    const client = new ApiClient(env.apiBaseUrl);
    await use(client);
    await client.dispose();
  },
  productsApi: async ({ apiClient }, use) => use(new ProductsApi(apiClient)),
  brandsApi: async ({ apiClient }, use) => use(new BrandsApi(apiClient)),
  authenticationApi: async ({ apiClient }, use) => use(new AuthenticationApi(apiClient)),
  usersApi: async ({ apiClient }, use) => use(new UsersApi(apiClient)),
});

export { expect } from '@playwright/test';
