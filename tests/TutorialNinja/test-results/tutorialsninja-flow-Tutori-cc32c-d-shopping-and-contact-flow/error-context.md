# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tutorialsninja-flow.spec.js >> Tutorialsninja end-to-end shopping and contact flow
- Location: tests\tutorialsninja-flow.spec.js:31:1

# Error details

```
TimeoutError: locator.waitFor: Timeout 35000ms exceeded.
Call log:
  - waiting for locator('//form[contains(@id,\'currency\')]//button[contains(@class,\'dropdown-toggle\')]').first() to be visible

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#content"
  - generic [ref=e3]:
    - banner
    - main [ref=e7]:
      - article [ref=e8]:
        - paragraph [ref=e17]:
          - text: For more details visit
          - link "https://tutorialsninja.com/demo" [ref=e18] [cursor=pointer]:
            - /url: https://tutorialsninja.com/demo
    - contentinfo [ref=e19]:
      - paragraph [ref=e26]:
        - text: Copyright © 2026 Tutorialsninja | Powered by
        - link "Astra WordPress Theme" [ref=e27] [cursor=pointer]:
          - /url: https://wpastra.com/
  - generic [ref=e28]: desktop
```

# Test source

```ts
  1  | 
  2  | const { BasePage } = require('./BasePage');
  3  | const { expect } = require('@playwright/test');
  4  | 
  5  | class HomePage extends BasePage {
  6  |   constructor(page) {
  7  |     super(page);
  8  | 
  9  |     // Currency dropdown
  10 |    this.currencyDropdown = page.locator(
  11 |   "//form[contains(@id,'currency')]//button[contains(@class,'dropdown-toggle')]"
  12 | );
  13 | 
  14 | this.currencyOption = (currencyCode) =>
  15 |   page.locator(
  16 |     `//form[contains(@id,'currency')]//button[@name='${currencyCode}']`
  17 |   );
  18 | 
  19 |     // Product link
  20 |     this.productLink = (productName) =>
  21 |       page.locator(`.product-thumb h4 a:text-is("${productName}")`);
  22 | 
  23 |     // Laptops menu
  24 |     this.laptopsMenu = page.getByRole('link', {
  25 |       name: 'Laptops & Notebooks',
  26 |       exact: true
  27 |     });
  28 | 
  29 |     this.showAllLaptops = page.getByRole('link', {
  30 |       name: 'Show All Laptops & Notebooks',
  31 |       exact: true
  32 |     });
  33 |   }
  34 | 
  35 |   // Select currency
  36 |   
  37 | async selectCurrency(currencyName) {
  38 | 
  39 |   // Wait for the page to load
  40 |   await this.page.waitForLoadState('domcontentloaded');
  41 | 
  42 |   const currencyCode =
  43 |     currencyName.toLowerCase() === 'euro'
  44 |       ? 'EUR'
  45 |       : currencyName;
  46 | 
  47 |   // Locate the original dropdown
  48 |   const dropdown = this.currencyDropdown.first();
  49 | 
  50 |   console.log('Current URL:', this.page.url());
  51 |   console.log('Currency dropdown count:',
  52 |     await this.currencyDropdown.count()
  53 |   );
  54 | 
> 55 |   await dropdown.waitFor({
     |                  ^ TimeoutError: locator.waitFor: Timeout 35000ms exceeded.
  56 |     state: 'visible',
  57 |     timeout: 35000
  58 |   });
  59 | 
  60 |   // Open dropdown
  61 |   await dropdown.click();
  62 | 
  63 |   // Locate currency option
  64 |   const currencyChoice = this.currencyOption(currencyCode);
  65 | 
  66 |   await currencyChoice.waitFor({
  67 |     state: 'visible',
  68 |     timeout: 10000
  69 |   });
  70 | 
  71 |   // Select currency
  72 |   await currencyChoice.click();
  73 | 
  74 |   console.log(`${currencyName} currency selected successfully`);
  75 | }
  76 | 
  77 | 
  78 |   // Open product
  79 |   async openProduct(productName) {
  80 |     await this.productLink(productName).first().click();
  81 | 
  82 |     await this.page.waitForLoadState('domcontentloaded');
  83 |   }
  84 | 
  85 |   // Open laptops category
  86 |   async openLaptopsScreen() {
  87 |     await this.laptopsMenu.hover();
  88 | 
  89 |     await this.showAllLaptops.click();
  90 | 
  91 |     await this.page.waitForLoadState('domcontentloaded');
  92 |   }
  93 | }
  94 | 
  95 | module.exports = { HomePage };
  96 | 
```