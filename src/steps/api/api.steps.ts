import { createBdd } from 'playwright-bdd';
import { test, expect } from '../../fixtures/customFixtures';
import { APIResponse } from '@playwright/test';
import { syntheticUser } from '../../utils/dataGenerator';

const { Given, When, Then } = createBdd(test);
let lastResponse: APIResponse | undefined;
let temporaryAccount = syntheticUser('integration');

async function body(response: APIResponse): Promise<any> {
  const text = await response.text();
  try { return JSON.parse(text); } catch { return { text }; }
}

Given('I have a unique synthetic account', async () => { temporaryAccount = syntheticUser('integration'); });

When('I request all products', async ({ productsApi }) => { lastResponse = await productsApi.getProducts(); });
Then('the products response should contain product data', async () => {
  expect(lastResponse).toBeDefined();
  expect(lastResponse!.status()).toBe(200);
  const json = await body(lastResponse!);
  expect(json).toHaveProperty('products');
  expect(Array.isArray(json.products)).toBeTruthy();
});

When('I send POST to products list', async ({ productsApi }) => { lastResponse = await productsApi.postProductsUnsupported(); });
Then('the API application response code should indicate method not allowed', async () => {
  expect(lastResponse).toBeDefined();
  expect(lastResponse!.status()).toBeLessThan(500);
  const json = await body(lastResponse!);
  expect(Number(json.responseCode)).toBeGreaterThanOrEqual(400);
});

When('I request all brands', async ({ brandsApi }) => { lastResponse = await brandsApi.getBrands(); });
Then('the brands response should contain brand data', async () => {
  expect(lastResponse!.status()).toBe(200);
  expect(await body(lastResponse!)).toHaveProperty('brands');
});
When('I send PUT to brands list', async ({ brandsApi }) => { lastResponse = await brandsApi.putBrandsUnsupported(); });

When('I search products by {string}', async ({ productsApi }, keyword: string) => { lastResponse = await productsApi.search(keyword); });
Then('the API should return matching products or an empty result', async () => {
  expect(lastResponse!.status()).toBe(200);
  const json = await body(lastResponse!);
  expect(json).toHaveProperty('responseCode');
  expect(json).toHaveProperty(['products']);
});
When('I search products without a parameter', async ({ productsApi }) => { lastResponse = await productsApi.searchWithoutParameter(); });
Then('the search API should report a missing parameter', async () => {
  expect(lastResponse!.status()).toBe(200);
  expect(await body(lastResponse!)).toEqual(expect.objectContaining({ responseCode: 400 }));
});

When('I verify login without email', async ({ authenticationApi }) => { lastResponse = await authenticationApi.verifyLoginWithoutEmail('x'); });
Then('the login API should report a missing email', async () => {
  expect(lastResponse!.status()).toBe(200);
  expect(await body(lastResponse!)).toEqual(expect.objectContaining({ responseCode: 400 }));
});
When('I verify login with invalid credentials', async ({ authenticationApi }) => { lastResponse = await authenticationApi.verifyLogin('BhushanQA@hotmail.com', 'IncorrectPassword!'); });
Then('the login API should report invalid credentials', async () => {
  expect(lastResponse!.status()).toBe(200);
  expect(await body(lastResponse!)).toEqual(expect.objectContaining({ responseCode: 404 }));
});
When('I send DELETE to verify login', async ({ authenticationApi }) => { lastResponse = await authenticationApi.deleteVerifyLoginUnsupported(); });

When('I create it through the API', async ({ usersApi }) => { lastResponse = await usersApi.createAccount(temporaryAccount); });
Then('the account creation response should succeed', async () => {
  expect(lastResponse!.status()).toBe(200);
  expect(await body(lastResponse!)).toEqual(expect.objectContaining({ responseCode: 201 }));
});

When('I read and update the temporary account', async ({ usersApi }) => {
  lastResponse = await usersApi.getByEmail(temporaryAccount.email);
  expect(lastResponse.status()).toBe(200);
  lastResponse = await usersApi.updateAccount(temporaryAccount.email, temporaryAccount.password, 'Updated QA');
});
Then('the account update should succeed', async () => {
  expect(lastResponse!.status()).toBe(200);
  expect(await body(lastResponse!)).toEqual(expect.objectContaining({ responseCode: 200 }));
});

When('I delete the temporary account', async ({ usersApi }) => { lastResponse = await usersApi.deleteAccount(temporaryAccount.email, temporaryAccount.password); });
Then('the account deletion should succeed', async () => {
  expect(lastResponse!.status()).toBe(200);
  expect(await body(lastResponse!)).toEqual(expect.objectContaining({ responseCode: 200 }));
});

When('I login with the temporary account', async ({ loginPage }) => { await loginPage.login(temporaryAccount.email, temporaryAccount.password); });
Then('I should be successfully logged in with the temporary account', async ({ loginPage }) => { await loginPage.expectLoggedIn(temporaryAccount.name); });
