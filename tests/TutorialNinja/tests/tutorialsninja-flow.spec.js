// tests/tutorialsninja-flow.spec.js
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { ContactUsPage } = require('../pages/ContactUsPage');

const accountDetails = {
  firstName: 'Samundeeswari',
  lastName: 'Muthukumaran',
  email: `samundeeswari.${Date.now()}@example.com`,
  telephone: '1234567890',
  company: 'Test Company',
  address1: '123 Test Street',
  address2: 'Test Area',
  city: 'Mississauga',
  postcode: 'L5B 3C1',
  country: 'Canada',
  region: 'Ontario',
  password: 'Test@1234',
  confirmPassword: 'Test@1234'
};

const contactDetails = {
  name: 'Samundeeswari Muthukumaran',
  email: `samundeeswari.${Date.now()}@example.com`,
  enquiry: 'This is an automated Playwright contact request.'
};

test('Tutorialsninja end-to-end shopping and contact flow', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const contactUsPage = new ContactUsPage(page);

  await test.step('Launch application and select Euro currency', async () => {
  await homePage.goto();
  await homePage.selectCurrency('Euro');
});

  await test.step('Canon EOS 5D - validate required option bug', async () => {
    await homePage.openProduct('Canon EOS 5D');
    await productPage.clickAddToCart();

    const optionError = await productPage.getOptionRequiredError();
    console.log('Canon EOS 5D option error:', optionError);

    expect(optionError).toBeTruthy();
  });

  await test.step('Add two iPhones to cart', async () => {
    await homePage.goToHome();
    await homePage.openProduct('iPhone');

    await productPage.setQuantity(2);
    await productPage.clickAddToCart();

    const successMessage = await productPage.getSuccessMessage();
    console.log('iPhone add-to-cart success message:', successMessage);

    expect(successMessage).toContain('Success');
  });

  await test.step('Open cart and update iPhone quantity to 3', async () => {
    await cartPage.openCartDropdownAndViewCart();
    await cartPage.changeQuantity('iPhone', 3);

    const ecoTax = await cartPage.getEcoTax();
    const vat = await cartPage.getVat();

    console.log('Eco Tax:', ecoTax);
    console.log('VAT Amount:', vat);

    await cartPage.clickCheckout();
  });

  await test.step('Print checkout error and remove iPhone', async () => {
    const checkoutError = await cartPage.getErrorMessage();
    console.log('Checkout error message:', checkoutError);

    expect(checkoutError).toBeTruthy();

    await cartPage.openShoppingCart();
    await cartPage.removeProduct('iPhone');
  });

  await test.step('Add HP Laptop and verify success', async () => {
    await homePage.goToHome();
    await homePage.openLaptopsScreen();

    await homePage.openProduct('HP LP3065');
    const defaultQuantity = await productPage.getDefaultQuantity();

    console.log('HP Laptop default quantity:', defaultQuantity);
    expect(defaultQuantity).toBe('1');

    await productPage.clickAddToCart();

    const successMessage = await productPage.getSuccessMessage();
    console.log('HP Laptop add-to-cart success message:', successMessage);

    expect(successMessage).toContain('Success');
  });

  await test.step('Apply invalid coupon and gift certificate', async () => {
    await cartPage.openShoppingCart();

    await cartPage.applyCoupon('ABCD123');
    const couponError = await cartPage.getErrorMessage();
    console.log('Coupon error message:', couponError);

    await cartPage.applyGiftCertificate('AXDFGH123');
    const giftCertificateError = await cartPage.getErrorMessage();
    console.log('Gift certificate error message:', giftCertificateError);

    expect(couponError).toBeTruthy();
    expect(giftCertificateError).toBeTruthy();

    await cartPage.clearCouponAndGiftCertificate();
    await cartPage.clickCheckout();
  });

  await test.step('Register account and validate payment method error', async () => {
    await checkoutPage.selectRegisterAccount();
    await checkoutPage.enterAccountAndBillingDetails(accountDetails);
    await checkoutPage.clickContinue();

    await checkoutPage.addComments('Please deliver between 9 AM and 5 PM.');
    await checkoutPage.clickContinue();

    const paymentError = await checkoutPage.getPaymentMethodError();
    console.log('Payment method error message:', paymentError);

    expect(paymentError).toBeTruthy();
  });

  await test.step('Submit contact request', async () => {
    await contactUsPage.openContactUs();
    await contactUsPage.submitContactRequest(contactDetails);
  });
});