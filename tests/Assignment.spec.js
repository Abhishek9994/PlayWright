const { test, expect } = require('@playwright/test');

test('example test', async ({ page }) => {
    
    const email = "Nothing@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Test@123");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 

    
    
});


test.only('End to End test', async ({ page }) => {

const email = "Nothing@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Test@123");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');  // wait for the network to be idle after login
   await page.locator(".card-body b").first().waitFor();  // wait for the product titles to be visible
   const titles = await page.locator(".card-body b").allTextContents(); 
   console.log(titles); 
   const count = await products.count();  // get the count of products

   // Loop through the products and add the desired product to the cart
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator("text= Add To Cart").click();  // click the "Add To Cart" button for the matching product
         break;
      }
   }

   // Here instead of using for loop and checking the text content of each product, we can directly use the text locator to find 
   // the desired product and click the "Add To Cart" button within that product card. This is a more efficient way to achieve the same result.
   // await page.locator(".card-body").filter({hasText: productName}).locator("text= Add To Cart").click();  
   // click the "Add To Cart" button for the product that contains the specified product name

 
   await page.locator("[routerlink*='cart']").click();
   //await page.pause();

 


 
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();  //new text syntax to check if the product is visible in the cart
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();

   await page.locator(".field .input").first().fill("1234567890");  // type the country name in the input field
   const dayDropdown = await page.locator(".field .input").nth(1);
   await dayDropdown.selectOption("12");
   const monthDropdown = await page.locator(".field .input").nth(2);
   await monthDropdown.selectOption("10");

   await page.locator(".field .input").nth(3).fill("123");
   await page.locator(".field .input").nth(4).fill("Automation Testing");





 
   await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 }); // type "ind" in the country input field with a delay between keystrokes
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();    // get the count of options in the dropdown


   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();  // get the text content of each option
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();  // click the option that matches " India"
         break;
      }
   }
   
   // Instead of using a for loop to iterate through the options, we can directly use the text locator to find and click the desired option in the dropdown. 
   // This is a more efficient way to achieve the same result.
   // await dropdown.locator("button").filter({hasText: " India"}).click();  // click the option that contains the text " India"


 
   expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();     // extract the order ID from the confirmation page
   console.log(orderId);
 
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
    // Loop through the rows of the orders table and click the "View" button for the order that matches the extracted order ID
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();     // get the order ID from the current row
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();   // the scope of script is only within the current row, so we can directly click the "View" button without needing to specify the text
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();









});