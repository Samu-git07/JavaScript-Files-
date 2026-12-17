// pages/BasePage.js
class BasePage {
  constructor(page) {
    this.page = page;
    this.homeIcon = page.locator('#logo a');
    this.shoppingCartTopLink = page.locator(
      'a:has-text("Shopping Cart")'
    );
    this.successAlert = page.locator('.alert-success');
    this.warningAlert = page.locator('.alert-danger');
  }

  async goto() {
  await this.page.goto('/', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
}

  
  async goToHome() {
    await this.homeIcon.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openShoppingCart() {
    await this.shoppingCartTopLink.first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async getSuccessMessage() {
    await this.successAlert.waitFor({ state: 'visible' });
    return (await this.successAlert.textContent())?.trim();
  }

  async getErrorMessage() {
    await this.warningAlert.first().waitFor({ state: 'visible' });
    return (await this.warningAlert.first().textContent())?.trim();
  }
}

module.exports = { BasePage };