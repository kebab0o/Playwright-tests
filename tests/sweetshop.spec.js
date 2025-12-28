const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { SweetsPage } = require('../pages/sweets.page');
const { LoginPage } = require('../pages/login.page');

/*kenan izetbegovic 230302183, these are my 5 selected cases
and they should all pass*/
test.describe('Sweet Shop Tests', () => {
  test('TC01: Navigate to sweets page using Browse Sweets button', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.clickBrowseSweets();

    await expect(page).toHaveURL(/\/sweets/);
   
    const heading = page.locator('h1');
    await expect(heading).toContainText(/Browse\s+sweets/i);
  });

test('TC03: Add a single product to the basket', async ({ page }) => {
  const sweets = new SweetsPage(page);
  await sweets.goto();


  const firstProductName = await page.locator('h4.card-title').first().innerText();

  
  const initialCount = await sweets.getBasketCount();
  await sweets.addFirstItem();
  const newCount = await sweets.getBasketCount();
  expect(newCount).toBe(initialCount + 1);

  
  await page.click('a[href="/basket"]');
  const basketItems = page.locator('#basketItems li');
  await page.waitForSelector('#basketItems li');
  const itemCount = await basketItems.count();
  expect(itemCount).toBeGreaterThan(0); 
  const firstBasketItemText = await basketItems.first().innerText();
  expect(firstBasketItemText).toContain(firstProductName);
});

  test('TC05: Attempt to log in with empty fields', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('', '');
    await expect(page).toHaveURL(/\/login/);
   
    const emailValid = await login.emailInput.evaluate((el) => el.checkValidity());
    const passwordValid = await login.passwordInput.evaluate((el) => el.checkValidity());
    expect(emailValid).toBe(false);
    expect(passwordValid).toBe(false);
  });

  test('TC07: Validate email format in login form', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('invalid email', 'Password123!');
 
    await expect(page).toHaveURL(/\/login/);

    const emailValid = await login.emailInput.evaluate((el) => el.checkValidity());
    expect(emailValid).toBe(false);
  });

  test('TC08: Password field is masked', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(login.passwordInput).toHaveAttribute('type', 'password');
  });
});
