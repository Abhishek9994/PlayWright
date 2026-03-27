const {test, expect}= require('@playwright/test');


test('First playwright test', async ({browser}) =>  {

    const context = await browser.newContext(); 
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.waitForTimeout(2000); // waits for 2 seconds

    const UserName = page.locator('#username');
    const SignInBtn = page.locator('#signInBtn');
    const CardTitles = page.locator(".card-body a");


    console.log(await page.title());
    await UserName.fill("rahulshetty");
    await page.locator("[name='password']").fill("Learning@830$3mK2");
    await SignInBtn.click();
    console.log(await page.locator("[style='display: block;']").textContent());
    await expect(page.locator("[style='display: block;']")).toContainText("Incorrect");

    await UserName.fill("");
    await UserName.fill("rahulshettyacademy");
    await SignInBtn.click();


    //Lets extract the elements after sign in 
    console.log(await CardTitles.nth(0).textContent());
    console.log(await CardTitles.nth(3).textContent());

    // This will give us all the titles in the form of array
    const AllTitiles = (await CardTitles.allTextContents());
    console.log(AllTitiles);



}
);

test('page playwright test', async ({page}) =>  {


    await page.goto("https://google.com");
    await page.waitForTimeout(2000); // waits for 2 seconds
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

}
);


test('Handling UI elements', async ({page}) =>  {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const UserName = page.locator('#username');
    await UserName.fill("rahulshettyacademy");
    await page.locator("[name='password']").fill("Learning@830$3mK2");
   
    // Handling dropdowns
    const Dropdown = page.locator("select.form-control");
    await Dropdown.selectOption("consult");  
    expect(await Dropdown.inputValue()).toBe("consult"); 
    console.log(expect(await Dropdown.inputValue()).toBe("consult")); 

    //Handling radio buttons - Normal click
    await page.locator("span.checkmark").last().click();
    await page.locator("#okayBtn").click(); 
    

    // Handling checkboxes
    await page.locator("#terms").check();
    expect(await page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck(); // This is for unchecking the checkbox
    expect(await page.locator("#terms")).not.toBeChecked(); // This is for verifying that the checkbox is unchecked

    // Handling links which are blinking on UI
    const DocumentsLink = page.locator("[href*='documents-request']");
    await expect(DocumentsLink).toHaveAttribute("Class", "blinkingText");



    

    //This will pause the execution and open the playwright inspector where we can see the state of the page and debug the code.
    // await page.pause(); 





});


test('Handling new page/child window', async ({browser}) =>  {

    const context = await browser.newContext();
    const page = await context.newPage();
    const UserName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const DocumentsLink = page.locator("[href*='documents-request']");

    // Now we need to use promise for executing the code in sequence as we are using the same page object for multiple actions
    //  and we need to wait for the page to load before performing any action on it.

    const [newPage] = await Promise.all([
        context.waitForEvent('page'), // Waits for a new page to be opened
        DocumentsLink.click() // Clicks on the link which will open a new page
    ]);

    const text = await newPage.locator("p.red").textContent(); // This will give us the text content of the element which is present on the new page
    console.log(text);

    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());




});


