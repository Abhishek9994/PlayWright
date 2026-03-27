
// in this file we will write all the locators and methods related to login page
// this is called page object model, we will create a class for each page and write all the locators and methods related to that page in that class


class LoginPage {

    constructor(page) {

        this.page = page;
        this.userName = page.locator("#userEmail")
        this.password = page.locator("#userPassword");
        this.signInbutton = page.locator("[value='Login']");

    }

    async goTO() {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }




    async validateLogin(username, password) {

        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
        await this.page.waitForLoadState('networkidle');  // wait for the network to be idle after login


    }







}

module.exports = { LoginPage };

