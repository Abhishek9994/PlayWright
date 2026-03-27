const {DashboardPage } = require('./Dashboardpage');
const {LoginPage} = require('./LoginPage');

class POManager {

    constructor(page) {
        this.page = page;
    this.loginPage = new LoginPage(this.page);  // Create an instance of the LoginPage class
    this.dashboardPage = new DashboardPage(this.page);  // Create an instance of the DashboardPage class

    
    
    }

    getLoginPage() {  // Method to return the instance of the LoginPage class
        return this.loginPage;
    }       

    getDashboardPage() {  // Method to return the instance of the DashboardPage class       
        return this.dashboardPage;
    }

}

module.exports = { POManager };