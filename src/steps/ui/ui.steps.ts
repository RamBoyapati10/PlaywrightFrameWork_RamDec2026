import { createBdd } from 'playwright-bdd';
import { test, expect } from '../../fixtures/customFixtures';
import { env, hasPrimaryCredentials } from '../../utils/envManager';
import { syntheticUser } from '../../utils/dataGenerator';
import { ApiClient } from '../../api/ApiClient';
import { UsersApi } from '../../api/UsersApi';

const { When, Then } = createBdd(test);
let existingEmailAccount: ReturnType<typeof syntheticUser> | undefined;

async function deleteExistingEmailAccount(): Promise<void> {
  if (!existingEmailAccount) return;
  const client = new ApiClient(env.apiBaseUrl);
  try {
    await new UsersApi(client).deleteAccount(existingEmailAccount.email, existingEmailAccount.password);
  } finally {
    await client.dispose();
    existingEmailAccount = undefined;
  }
}

Then('the home page should be loaded', async ({ homePage }) => { await homePage.verifyLoaded(); });
Then('the navigation menu should include Products, Cart and Signup, Login', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Products' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cart' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
});

When('I enter invalid credentials', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.enterCredentials(env.testUserEmail, 'IncorrectPassword!');
});
When('I submit the login form', async ({ loginPage }) => {
  await loginPage.submit();
});
Then('I should see a login error message', async ({ loginPage }) => { await loginPage.expectLoginError(); });

When('I login with supplied credentials if available', async ({ loginPage }) => {
  test.skip(!hasPrimaryCredentials(), 'Supplied account credentials are not configured');
  await loginPage.login(env.testUserEmail, env.testUserPassword);
});
Then('I should be successfully logged in if credentials exist', async ({ loginPage }) => {
  if (!hasPrimaryCredentials()) return;
  await loginPage.expectLoggedIn(env.testUserName || undefined);
});

When('I logout if successfully authenticated', async ({ loginPage }) => {
  await loginPage.logout();
});
Then('the logout result should be verified if credentials exist', async ({ page }) => {
  await expect(page).toHaveURL(/login/);
});

When('I register a unique synthetic customer', async ({ registrationPage }) => {
  const user = syntheticUser('register');
  await registrationPage.startRegistration(user.name, user.email);
  await registrationPage.completeRegistration(user.password);
});
Then('I should see account created', async ({ registrationPage }) => { await registrationPage.expectAccountCreated(); });

When('I try to register using an existing email', async ({ registrationPage }) => {
  existingEmailAccount = syntheticUser('existing');
  const client = new ApiClient(env.apiBaseUrl);
  try {
    const response = await new UsersApi(client).createAccount(existingEmailAccount);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual(expect.objectContaining({ responseCode: 201 }));
  } finally {
    await client.dispose();
  }
  try {
    await registrationPage.startRegistration(existingEmailAccount.name, existingEmailAccount.email);
  } catch (error) {
    await deleteExistingEmailAccount();
    throw error;
  }
});
Then('I should see an existing email error', async ({ registrationPage }) => {
  try {
    await registrationPage.expectExistingEmailError();
  } finally {
    await deleteExistingEmailAccount();
  }
});

Then('product cards should be visible', async ({ page }) => { await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible(); });
When('I view the first product', async ({ productsPage }) => { await productsPage.viewFirstProduct(); });
Then('product details should be visible', async ({ productDetailsPage }) => { await productDetailsPage.verifyDetails(); });

When('I search for {string}', async ({ productsPage }, keyword: string) => { await productsPage.search(keyword); });
Then('search results should match at least {string}', async ({ productsPage }, minimum: string) => { await productsPage.expectSearchResults(Number(minimum)); });
Then('no search products should be shown', async ({ productsPage }) => { await productsPage.expectSearchResults(0); });

When('I add the first product to the cart', async ({ productsPage }) => { await productsPage.addFirstToCart(); });
When('I continue shopping', async ({ productsPage }) => { await productsPage.continueShopping(); });
Then('the cart should contain at least one item', async ({ cartPage }) => { await cartPage.expectItemCount(1); });
When('I remove the first cart item', async ({ cartPage }) => { await cartPage.removeFirstItem(); });
Then('the cart state should be updated', async ({ page }) => { await expect(page).toHaveURL(/view_cart/); });

When('I proceed to checkout', async ({ cartPage }) => { await cartPage.proceedToCheckout(); });
Then('checkout should show login or address state', async ({ page }) => {
  await expect(page.locator('body')).toContainText(/Register|Login|Address Details|Checkout/i);
});

When('I submit the contact form with synthetic details', async ({ contactPage }) => { await contactPage.submit('QA Automation', `qa_${Date.now()}@example.com`); });
Then('I should see contact submission success', async ({ contactPage }) => { await contactPage.expectSuccess(); });

When('I subscribe with a valid synthetic email', async ({ homePage }) => { await homePage.subscribe(`qa_${Date.now()}@example.com`); });
When('I subscribe from the footer with a synthetic email', async ({ homePage }) => { await homePage.subscribe(`qa_${Date.now()}@example.com`); });
Then('I should see the subscription success message', async ({ page }) => { await expect(page.getByText(/You have been successfully subscribed/i)).toBeVisible(); });

When('I scroll to the bottom', async ({ homePage }) => { await homePage.scrollToBottom(); });
Then('the scroll position should be below the top', async ({ page }) => {
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});
When('I scroll to the top', async ({ homePage }) => { await homePage.scrollToTop(); });
