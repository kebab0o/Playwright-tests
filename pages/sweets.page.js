// Page Object for Sweets page
class SweetsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.addToBasketButtons = page.locator('text=Add to Basket');
    this.basketCounter = page.locator('a[href="/basket"] span.badge-success');
  }

  async goto() {
    await this.page.goto('/sweets');
  }

  async addFirstItem() {
    await this.addToBasketButtons.first().click();
  }

  async addItem(index) {
    await this.addToBasketButtons.nth(index).click();
  }

  async getBasketCount() {
    const text = await this.basketCounter.innerText();
    return parseInt(text.trim(), 10);
  }
}
module.exports = { SweetsPage };
