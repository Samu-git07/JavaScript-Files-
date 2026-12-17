// pages/ProductPage.js
const { BasePage } = require('./BasePage');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);

    this.productTitle = page.locator('#content h1');
    this.quantityInput = page.locator('#input-quantity');
    this.addToCartButton = page.locator('#button-cart');

    this.optionError = page.locator('.text-danger');
    this.optionDropdown = page.locator(
      'select.form-control, select[id^="input-option"]'
    );
  }

  async setQuantity(quantity) {
    await this.quantityInput.fill(String(quantity));
  }

  async clickAddToCart() {
    await this.addToCartButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getOptionRequiredError() {
    await this.optionError.first().waitFor({ state: 'visible' });
    return (await this.optionError.first().textContent())?.trim();
  }

  async getDefaultQuantity() {
    return await this.quantityInput.inputValue();
  }
}

module.exports = { ProductPage };