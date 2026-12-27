const {test, expect} = require ('@playwright/test');

test ("E2E",async({page})=>{
await page.goto("https://rahulshettyacademy.com/client/")

// -------Login Section------
const C_username=page.locator("[formcontrolname='userEmail']")
const C_password=page.locator("#userPassword")
const Email="blkkgh@olipii.com"
const C_login=page.locator(".login-btn")
await C_username.fill(Email)
await C_password.fill("Abcd@1234")
await C_login.click()

// -----Product Listing Section --------------
const products=page.locator(".card-body");
const count=await products.count();
const productName="iphone 13 pro";

//The "waitForLoadState('networkidle')" is a method is used to wait until network activity becomes idle.
await page.waitForLoadState('networkidle')
console.log(await page.locator(".card-body b").allTextContents());

// Adding one particular product in the cart using loop
for(let i=0;i<count;i++){

    if(await products.nth(i).locator("b").textContent() === productName){
        await products.nth(i).locator("text = Add To Cart").click()
        // console.log("Product added to the card:",productName,"Successfully.");
        break;
    }
}
await page.locator("[routerlink*='cart']").click();

// ------Cart Section-------
await page.locator("div li").first().waitFor();
const bool=await page.locator("h3:has-text('iphone 13 pro')").isVisible();
expect(bool).toBeTruthy();
await page.locator("button[type*='button']").nth(1).click();

// --------Personal Information--------
expect(await page.locator("text= Payment Method ").isVisible());
expect(await page.locator(".icon-credit-card").isVisible());
const input_= page.locator("input.input.txt.text-validated").first();

// --------Credit Card Number Section---------
await (expect(input_).toHaveValue("4542 9931 9292 2293"));

// -----Name on Card Section --------
await page.locator(".field.small input").first().fill("456");
await page.locator("//div[@class='payment__info']//div[3]//div[1]//input[1]").fill("Vishnu")

// ---Coupon Section---
await page.locator("input[name='coupon']").fill("rahulshettyacademy")
await page.locator("button[type*='submit']").click()
await expect(page.locator("p[class$='mt-1 ng-star-inserted']").isVisible("* Coupon Applied"))

// Verifying the same Email is displaying in the Shipping Information Section
expect(page.locator(".user__name [type=text]").first()).toHaveText(Email);

// ----------Shipping Information Section---------
const countryinput= page.locator("[placeholder*='Country']")
await countryinput.click() //Ensure before type the value in the input-box
await countryinput.pressSequentially("ind", { delay: 150 });

// Waiting for the dorpdown is visible
const dropdown = page.locator(".ta-results")
await dropdown.waitFor({state:'visible'})
const optioncount= await dropdown.locator('button').count()
for(let i=0; i<optioncount;i++){
    const textcontent=await dropdown.locator('button').nth(i).textContent();
    if(textcontent.trim() === "India"){
        await dropdown.locator('button').nth(i).click();
        console.log("Country name clicked:", textcontent);
        break;
    }
}
await page.locator(".action__submit").click();
// ------Thankyou for the order Section---------
await expect (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
await expect(page.locator(".m-3 [class='title']")).toHaveText(productName) //Ensuring that the product name is same which I add in that cart

// ------Grabing the Order I'd---------
const order_id=await page.locator(".em-spacer-1 .ng-star-inserted").textContent()

// ------Landing Order Section---------
await page.locator("button[routerlink*='myorders']").click();
const table= page.locator(".table-bordered")
const table_order_count=await table.locator("[scope='row']").count()

for (let i=0; i<table_order_count; i++){
    const row=await table.locator("[scope='row']").nth(i).allInnerTexts();
    if(order_id.includes(row)){

        // --------Landing Order Detailed page--------
        expect(await table.locator("button.btn-primary").nth(i).click());
        break;
}}

const orderId_Details = await page.locator(".col-text").textContent();
expect (order_id.includes(orderId_Details)).toBeTruthy()
await expect( page.locator('p:has-text("Thank you for Shopping With Us")')).toBeVisible();
await expect( page.locator(".email-title").isVisible());
})