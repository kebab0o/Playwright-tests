// Page Object for Home page
class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.browseSweetsButton = page.locator('text=Browse Sweets');
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickBrowseSweets() {
    await this.browseSweetsButton.click();
  }
}

module.exports = { HomePage };
