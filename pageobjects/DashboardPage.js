class DashboardPage {


    constructor(page) {     
// Initialize locators for the dashboard page

        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart =  page.locator("[routerlink*='cart']");


}


    async searchProductAddCart(productName) {           // Method to search for a product and add it to the cart

     await this.productsText.first().waitFor();  // wait for the product titles to be visible
   const titles = await this.productsText.allTextContents();
   console.log(titles);
   const count = await this.products.count();  // get the count of products

   // Loop through the products and add the desired product to the cart
   for (let i = 0; i < count; ++i) {
      if (await this.products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await this.products.nth(i).locator("text= Add To Cart").click();  // click the "Add To Cart" button for the matching product
         break;
      }
   }


}

    async navigateToCart() {   // Method to navigate to the cart page
  await this.cart.click();   
}



}

module.exports = { DashboardPage };