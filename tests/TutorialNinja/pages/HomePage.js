
const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test');

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // Currency dropdown
   this.currencyDropdown = page.locator(
  "//form[contains(@id,'currency')]//button[contains(@class,'dropdown-toggle')]"
);

this.currencyOption = (currencyCode) =>
  page.locator(
    `//form[contains(@id,'currency')]//button[@name='${currencyCode}']`
  );

    // Product link
    this.productLink = (productName) =>
      page.locator(`.product-thumb h4 a:text-is("${productName}")`);

    // Laptops menu
    this.laptopsMenu = page.getByRole('link', {
      name: 'Laptops & Notebooks',
      exact: true
    });

    this.showAllLaptops = page.getByRole('link', {
      name: 'Show All Laptops & Notebooks',
      exact: true
    });
  }

  // Select currency
  
async selectCurrency(currencyName) {

  // Wait for the page to load
  await this.page.waitForLoadState('domcontentloaded');

  const currencyCode =
    currencyName.toLowerCase() === 'euro'
      ? 'EUR'
      : currencyName;

  // Locate the original dropdown
  const dropdown = this.currencyDropdown.first();

  console.log('Current URL:', this.page.url());
  console.log('Currency dropdown count:',
    await this.currencyDropdown.count()
  );

  await dropdown.waitFor({
    state: 'visible',
    timeout: 35000
  });

  // Open dropdown
  await dropdown.click();

  // Locate currency option
  const currencyChoice = this.currencyOption(currencyCode);

  await currencyChoice.waitFor({
    state: 'visible',
    timeout: 10000
  });

  // Select currency
  await currencyChoice.click();

  console.log(`${currencyName} currency selected successfully`);
}


  // Open product
  async openProduct(productName) {
    await this.productLink(productName).first().click();

    await this.page.waitForLoadState('domcontentloaded');
  }

  // Open laptops category
  async openLaptopsScreen() {
    await this.laptopsMenu.hover();

    await this.showAllLaptops.click();

    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { HomePage };
