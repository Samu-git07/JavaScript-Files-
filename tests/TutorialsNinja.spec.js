const { test, expect } = require('@playwright/test');

test('TutorialsNinja E2E Scenario', async ({ page }) => {

  // -------------------------------------------------
  // 1. Launch Application
  // -------------------------------------------------

  await page.goto('https://tutorialsninja.com/demo/');
  await page.waitForLoadState('networkidle');

  // -------------------------------------------------
  // 2. Change Currency to Euro
  // -------------------------------------------------

  await page.click('button.dropdown-toggle >> text=Currency');
  await page.click('text=€ Euro');

  // -------------------------------------------------
  // 3. Canon EOS 5D Camera
  // -------------------------------------------------

  await page.locator('a').filter({ hasText: 'Cameras' }).click();

  await page.click('text=Canon EOS 5D');

  await page.click('#button-cart');

  const cameraError =
    await page.locator('.text-danger').first().textContent();

  console.log('Canon Camera Error Message : ', cameraError);

  // -------------------------------------------------
  // 4. Home Screen -> iPhone
  // -------------------------------------------------

  await page.click('.fa-home');

  await page.click('text=iPhone');

  await page.fill('#input-quantity', '2');

  await page.click('#button-cart');

  const iphoneSuccess = await page.locator('.alert-success').textContent();

  // -------------------------------------------------
  // 5. Print Success Message
  // -------------------------------------------------

  console.log(
    'iPhone Success Message : ',
    iphoneSuccess.replace('×', '').trim()
  );

  // -------------------------------------------------
  // 6. Cart Icon -> View Cart
  // -------------------------------------------------

  await page.click('#cart button');

  await page.click('text=View Cart');

  // -------------------------------------------------
  // 7. Update Quantity to 3
  // -------------------------------------------------

  const quantityBox = page.locator(
    'input[name*=quantity]'
  ).first();

  await quantityBox.fill('3');

  await page.locator('button[data-original-title="Update"]').click();

  // -------------------------------------------------
  // 8. Print Eco Tax and VAT
  // -------------------------------------------------

  const ecoTax = await page
    .locator('table.table-bordered')
    .locator('tr')
    .filter({ hasText: 'Eco Tax' })
    .locator('td')
    .nth(1)
    .textContent();

  console.log('Eco Tax : ', ecoTax);

  const vatTax = await page
    .locator('table.table-bordered')
    .locator('tr')
    .filter({ hasText: 'VAT' })
    .locator('td')
    .nth(1)
    .textContent();

  console.log('VAT Tax : ', vatTax);

  await page.click('text=Checkout');

  // -------------------------------------------------
  // 9. Checkout Error Message & Remove Product
  // -------------------------------------------------

  const checkoutError =
    await page.locator('.alert-danger').textContent();

  console.log(
    'Checkout Error : ',
    checkoutError.replace('×', '').trim()
  );

  await page.locator('button[data-original-title="Remove"]').click();

  // -------------------------------------------------
  // 10. Laptops -> HP LP3065
  // -------------------------------------------------

  await page.hover('text=Laptops & Notebooks');
  await page.click('text=Show All Laptops & Notebooks');

  await page.click('text=HP LP3065');

  const defaultQty =
    await page.locator('#input-quantity').inputValue();

  console.log('Default Quantity : ', defaultQty);

  expect(defaultQty).toBe('1');

  await page.click('#button-cart');

  const hpSuccess =
    await page.locator('.alert-success').textContent();

  console.log(
    'HP Product Success Message : ',
    hpSuccess.replace('×', '').trim()
  );

  await expect(page.locator('.alert-success'))
    .toContainText('Success');

  // -------------------------------------------------
  // 11. Shopping Cart -> Coupon Validation
  // -------------------------------------------------

  await page.click('text=shopping cart');

  await page.locator('a[href="#collapse-coupon"]').click();

  await page.fill('#input-coupon', 'ABCD123');

  await page.click('#button-coupon');

  const couponError =
    await page.locator('.alert-danger').textContent();

  console.log(
    'Coupon Error : ',
    couponError.replace('×', '').trim()
  );

  // -------------------------------------------------
  // 12. Gift Voucher Validation
  // -------------------------------------------------

  await page.locator('a[href="#collapse-voucher"]').click();

  await page.fill('#input-voucher', 'AXDFGH123');

  await page.click('#button-voucher');

  const voucherError =
    await page.locator('.alert-danger').textContent();

  console.log(
    'Gift Certificate Error : ',
    voucherError.replace('×', '').trim()
  );

  // -------------------------------------------------
  // 13. Clear Both Fields and Checkout
  // -------------------------------------------------

  await page.fill('#input-coupon', '');

  await page.fill('#input-voucher', '');

  await page.click('text=Checkout');

  // -------------------------------------------------
  // 14. Register Account
  // -------------------------------------------------

  await page.check('input[value="register"]');

  await page.click('#button-account');

  await page.fill('#input-payment-firstname', 'John');
  await page.fill('#input-payment-lastname', 'Smith');

  const email =
    `john${Date.now()}@mailinator.com`;

  await page.fill('#input-payment-email', email);

  await page.fill('#input-payment-telephone', '9999999999');

  await page.fill('#input-payment-address-1', 'Toronto Street');
  await page.fill('#input-payment-city', 'Toronto');
  await page.fill('#input-payment-postcode', '10001');

  await page.selectOption(
    '#input-payment-country',
    { label: 'Canada' }
  );

  await page.waitForTimeout(2000);

  await page.selectOption(
    '#input-payment-zone',
    { index: 1 }
  );

  await page.fill('#input-payment-password', 'Password@123');
  await page.fill('#input-payment-confirm', 'Password@123');

  await page.check('input[name="agree"]');

  await page.click('#button-register');

  // -------------------------------------------------
  // 15. Add Comments & Validate Payment Error
  // -------------------------------------------------

  await page.fill(
    'textarea[name="comment"]',
    'Order comments added by Playwright automation'
  );

  await page.click('#button-shipping-method');

  await page.check('input[name="agree"]');

  await page.click('#button-payment-method');

  const paymentError =
    await page.locator('.alert.alert-danger').textContent();

  console.log(
    'Payment Method Error : ',
    paymentError.replace('×', '').trim()
  );

  // -------------------------------------------------
  // 16. Contact Us
  // -------------------------------------------------

  await page.click('text=Contact Us');

  await page.fill('#input-name', 'John Smith');
  await page.fill('#input-email', email);
  await page.fill(
    '#input-enquiry',
    'Automation contact request using Playwright.'
  );

  await page.click('input[value="Submit"]');

  await page.click('text=Continue');

});