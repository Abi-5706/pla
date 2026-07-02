const {test,expect} = require('@playwright/test');


//Assignment task after he done in video
test.skip("Login Page",async({browser,page})=>{
   // const context = await browser.newContext();
    //const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("sakthiabirami26@gmail.com");
    await page.locator("#userPassword").fill("Abi@2004");
    await page.locator("#login").click();
    const cardTitles = page.locator(".card-body b")//iphone, samsung ,realme(parent and child class)
    //waitforloadstate help to load the complete pages to be loaded with the networkidle state in dynamically
    await page.waitForLoadState('networkidle'); //it shows in the format array of json ['iphone','samsung','realme']
    console.log(await(cardTitles).allTextContents());//[]empty array of objects
    console.log(await cardTitles.last().textContent());
    //difference between textcontent and alltextcontent 
    //textcontent will automatically playwright will wait for the page to be load and display the entire text
    //whereas alltextcontent will not load explicity we have to give waitforloadstate()method
    //sometimes networkidle is not working flakky state so we use this method
    await cardTitles.last().waitFor();
    const allitems = await cardTitles.allTextContents();
    console.log(allitems);
})