const {test,expect} = require('@playwright/test');


test.skip("page title",async({browser,page})=>{
    //get title and make assertion
    await page.goto("https://www.google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");//case sensitive Google is not same as google
})

test.skip("Browser context page",async({browser,page})=>{
    const UserName = page.locator("[type='text']");
    const SignIn = page.locator("[type='submit']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const cardTitles = page.locator(".card-body a");
    //displaying incorrect username and password on the console screen
    await UserName.fill("rahulshetty");// [attribute='value'] ("[type='value']")
    //the correct usename is rahulshettyacademy but i have given incorrectly
    await page.locator("#password").fill("Learning@830$3mK2");//class id = #id
    await SignIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    //initially it is in none state while typing incorrect username and password it changed to block state
    //assertion checking whether it has incorrect value
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    //check if the text is present is there or not partial text is also accepted.Incorrect password give incorrect alone
    //Giving correct information
    //await UserName.fill("");//to make usename is empty
    await UserName.fill("rahulshettyacademy");
    await SignIn.click();
    console.log(await cardTitles.first().textContent());
    //another method with indexing
    console.log(await cardTitles.nth(2).textContent());
    //to make it simple i want see all the list of the card items in the page array format
    await cardTitles.first().waitFor({state:'visible'});//it will load the entire card images(otherwise give waitFor())
    const allcardItems = await cardTitles.allTextContents();//stored in the array format
    console.log(allcardItems);//display in the array/list items of all the elements
})



test.only("UI controls",async({browser,page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const UserName = page.locator("#username");
    const password = page.locator("#password");
    const SignIn = page.locator('#signInBtn');
    const DocumentLink = page.locator("[href*=\'document\']");
    await UserName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await SignIn.click();
   //Dropdown box like student,teacher,consultant choose any one
   //Dropdown na select use pananum inside the loactor select.classid then choose selectOption("value") 
    const dropdown = page.locator("select.form-control");//tagname.className otherwise simply use .classname
    await dropdown.selectOption("teach");
    //radio button select one of the following eg.male , female
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());//o/p will be displayed for user inconsole
    await expect(page.locator(".radiotextsty").last()).toBeChecked();//assertion used
    await page.locator("#terms").click();
    //Assertion to be used to validate the checkbox have be suucessfully clicked or not eg.terms and policy
    await expect(page.locator("#terms")).toBeChecked();
    //how to check whether the user is not checked the check box
    await page.locator("#terms").uncheck();
    //difference in the below line
    //first await statement will executed and assertion will work accordingly
    //click pani irudhana athu fasle aaku validate(assertoion)use panum bothu
    expect (await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(DocumentLink).toHaveAttribute("class","blinkingText");
    







})
