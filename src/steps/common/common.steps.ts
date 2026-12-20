import { createBdd } from 'playwright-bdd';
import { test, expect } from '../../fixtures/customFixtures';

const { Given, When, Then } = createBdd(test);

Given('I navigate to the application', async ({ homePage }) => { await homePage.open(); });
Given('I navigate to the login page', async ({ loginPage }) => { await loginPage.open(); });
Given('I navigate to the products page', async ({ productsPage }) => { await productsPage.open(); });
Given('I open the contact page', async ({ contactPage }) => { await contactPage.open(); });
Given('I open the cart page', async ({ cartPage }) => { await cartPage.open(); });
Given('I navigate to a product', async ({ productsPage }) => { await productsPage.open(); });
When('I open the cart', async ({ cartPage }) => { await cartPage.open(); });
When('I open the test cases page', async ({ homePage }) => { await homePage.openTestCases(); });
When('I open the login page', async ({ loginPage }) => { await loginPage.open(); });
Then('the test cases page should be visible', async ({ page }) => { await expect(page).toHaveURL(/test_cases/); });
Then('the home page should remain visible', async ({ page }) => { await expect(page.locator('header')).toBeVisible(); });
