import { test, expect } from '@playwright/test';
 
test('Playwright Special locators', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");

    await page.getByLabel("Check me out if you Love IceCreams!").click(); // click the checkbox using label text
    await page.getByLabel("Employed").check();  // check the radio button using label text
    await page.getByLabel("Gender").selectOption("Female"); // select an option from the dropdown using label text
    await page.getByPlaceholder("Password").fill("abc123"); // fill the input field using placeholder text
    await page.getByRole("button", {name: 'Submit'}).click();  // click the button using role and name
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();  // verify that the success message is visible using text locator
    await page.getByRole("link",{name : "Shop"}).click();   // click the link using role and name
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click(); // click the "Add to Cart" button for the card that contains the text "Nokia Edge"
 

 
});
 
 
 