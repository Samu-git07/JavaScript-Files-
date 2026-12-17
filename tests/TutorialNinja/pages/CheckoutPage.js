// pages/CheckoutPage.js
const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);

    this.guestCheckoutRadio = page.locator('#input-account-guest');
    this.registerAccountRadio = page.locator('#input-account-register');

    this.continueButton = page.locator(
      '//input[@value="Continue"] | //button[normalize-space()="Continue"]'
    );

    this.firstName = page.locator('#input-payment-firstname');
    this.lastName = page.locator('#input-payment-lastname');
    this.email = page.locator('#input-payment-email');
    this.telephone = page.locator('#input-payment-telephone');

    this.company = page.locator('#input-payment-company');
    this.address1 = page.locator('#input-payment-address-1');
    this.address2 = page.locator('#input-payment-address-2');
    this.city = page.locator('#input-payment-city');
    this.postcode = page.locator('#input-payment-postcode');
    this.country = page.locator('#input-payment-country');
    this.region = page.locator('#input-payment-zone');

    this.password = page.locator('#input-payment-password');
    this.confirmPassword = page.locator('#input-payment-confirm');

    this.comment = page.locator('#input-comment');

    this.paymentMethodError = page.locator('.alert-danger, .text-danger');
  }

  async selectRegisterAccount() {
    await this.registerAccountRadio.check();
  }

  async enterAccountAndBillingDetails(details) {
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.email.fill(details.email);
    await this.telephone.fill(details.telephone);
    await this.company.fill(details.company);
    await this.address1.fill(details.address1);
    await this.address2.fill(details.address2);
    await this.city.fill(details.city);
    await this.postcode.fill(details.postcode);

    await this.country.selectOption({ label: details.country });
    await this.region.selectOption({ label: details.region });

    await this.password.fill(details.password);
    await this.confirmPassword.fill(details.confirmPassword);
  }

  async clickContinue() {
    await this.continueButton.first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async addComments(comment) {
    await this.comment.fill(comment);
  }

  async getPaymentMethodError() {
    await this.paymentMethodError.first().waitFor({ state: 'visible' });
    return (await this.paymentMethodError.first().textContent())?.trim();
  }
}

module.exports = { CheckoutPage };