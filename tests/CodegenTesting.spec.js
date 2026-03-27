const {test, expect}= require('@playwright/test');

test('Codegen test', async ({page}) =>  {


  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.locator('form input[name="name"]').click();
  await page.locator('form input[name="name"]').fill('Abhishek');
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').fill('Nothing@gmail.com');
  await page.locator('form div').filter({ hasText: 'Password' }).click();
  await page.locator('form div').filter({ hasText: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@123');
  await page.getByLabel('Gender').selectOption('Female');
  await page.getByLabel('Gender').selectOption('Male');
  await page.locator('input[name="bday"]').fill('2026-01-01');
  await page.getByRole('button', { name: 'Submit' }).click();







});