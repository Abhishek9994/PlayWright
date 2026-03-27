const { When, Then, Given } = require('@cucumber/cucumber');
const { POManager } = require('../pageobjects/POManager');
const { playwright } = require('@playwright/test');

let browser, context, page, poManager;

Given('a login to Ecommerce application with {string} and {string}', async (username, password) => {
  browser = await playwright.chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
  poManager = new POManager(page);

  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username, password);
});

When('Add {string} to Cart', async (productName) => {
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchProductAddCart(productName);
  await dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart', async (productName) => {
  const cartPage = poManager.getCartPage();
  await cartPage.VerifyProductIsDisplayed(productName);
  await cartPage.Checkout();
});

When('Enter valid details and Place the Order', async function () {
  const ordersReviewPage = poManager.getOrdersReviewPage();
  await ordersReviewPage.searchCountryAndSelect("ind", "India");
  const orderId = await ordersReviewPage.SubmitAndGetOrderId();
  console.log("Order ID:", orderId);

  // store orderId in World context
  this.orderId = orderId;
});

Then('Verify order is present in the OrderHistory', async function () {
  const orderHistoryPage = poManager.getOrderHistoryPage();
  await orderHistoryPage.navigateToOrders();
  await orderHistoryPage.verifyOrderPresent(this.orderId);
});

