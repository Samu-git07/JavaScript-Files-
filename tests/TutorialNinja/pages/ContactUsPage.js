// pages/ContactUsPage.js
const { BasePage } = require('./BasePage');

class ContactUsPage extends BasePage {
  constructor(page) {
    super(page);

    this.contactUsLink = page.locator(
      '//footer//a[normalize-space()="Contact Us"]'
    );

    this.name = page.locator('#input-name');
    this.email = page.locator('#input-email');
    this.enquiry = page.locator('#input-enquiry');
    this.continueButton = page.locator(
      '//input[@value="Continue"] | //button[normalize-space()="Continue"]'
    );
  }

  async openContactUs() {
    await this.contactUsLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async submitContactRequest(contactDetails) {
    await this.name.fill(contactDetails.name);
    await this.email.fill(contactDetails.email);
    await this.enquiry.fill(contactDetails.enquiry);
    await this.continueButton.first().click();
    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = { ContactUsPage };