// Page Object for Login page
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Use selectors for email and password inputs
    this.emailInput = page.locator('input[type="email"], input#email');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button:has-text("Login"), input[type="submit"]:has-text("Login")');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email, password) {
    if (email !== undefined) {
      await this.emailInput.fill(email);
    }
    if (password !== undefined) {
      await this.passwordInput.fill(password);
    }
    await this.loginButton.click();
  }
}
module.exports = { LoginPage };
