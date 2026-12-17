// pages/CartPage.js
const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);

    this.cartIcon = page.locator('#cart button');
    this.viewCartButton = page.locator(
      '//ul[contains(@class,"dropdown-menu")]//a[normalize-space()="View Cart"]'
    );

    this.quantityInput = (productName) =>
      page.locator(
        `//td[contains(normalize-space(),"${productName}")]/following-sibling::td//input[contains(@name,"quantity")]`
      );

    this.updateButton = page.locator(
      '//button[contains(normalize-space(),"Update")]'
    );

    this.removeButton = (productName) =>
      page.locator(
        `//td[contains(normalize-space(),"${productName}")]/following-sibling::td//button[contains(@data-original-title,"Remove")]`
      );

    this.ecoTaxText = page.locator(
      '//tr[contains(normalize-space(),"Eco Tax")]/td[2]'
    );

    this.vatText = page.locator(
      '//tr[contains(normalize-space(),"VAT")]/td[2]'
    );

    this.checkoutButton = page.locator(
      '//a[normalize-space()="Checkout"]'
    );

    this.couponInput = page.locator('#input-coupon');
    this.giftCertificateInput = page.locator('#input-voucher');
    this.applyCouponButton = page.locator('#button-coupon');
    this.applyGiftCertificateButton = page.locator('#button-voucher');
  }

  async openCartDropdownAndViewCart() {
    await this.cartIcon.click();
    await this.viewCartButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async changeQuantity(productName, quantity) {
    const input = this.quantityInput(productName);
    await input.waitFor({ state: 'visible' });
    await input.fill(String(quantity));
    await this.updateButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getEcoTax() {
    await this.ecoTaxText.waitFor({ state: 'visible' });
    return (await this.ecoTaxText.textContent())?.trim();
  }

  async getVat() {
    await this.vatText.waitFor({ state: 'visible' });
    return (await this.vatText.textContent())?.trim();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async removeProduct(productName) {
    await this.removeButton(productName).click();
    await this.page.waitForLoadState('networkidle');
  }

  async applyCoupon(code) {
    await this.couponInput.fill(code);
    await this.applyCouponButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async applyGiftCertificate(code) {
    await this.giftCertificateInput.fill(code);
    await this.applyGiftCertificateButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clearCouponAndGiftCertificate() {
    await this.couponInput.fill('');
    await this.giftCertificateInput.fill('');
  }
}

module.exports = { CartPage };