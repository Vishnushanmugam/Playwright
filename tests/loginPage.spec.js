const {test,expect} =require ('@playwright/test')

test("Login Page Validating",async({page})=> {
// Navigating to the url page
await page.goto("https://www.saucedemo.com/");

// Checking the land in the page and print the page title
await expect (page).toHaveTitle("Swag Labs")
console.log(await page.title())

// User input and clciking the login button

const userName=page.locator('#user-name');
const Password=page.locator("[type='password']")
const Submit=page.locator("[name='login-button']")
const fail=page.locator('.error-message-container')

await userName.fill('locked_out_user');
await Password.fill('secret_sauce');
await Submit.click()

// Printing the error message for invalid username/password and checking the error message contains the particular text
const error= await fail.textContent()
console.log(error)

if (error == "Epic sadface: Sorry, this user has been locked out."){
    await userName.clear();
    await userName.fill("standard_user")
    await Submit.click()
}else{
    console.log("Login Success")
}
    console.log(await page.locator('#item_4_title_link').textContent())
    console.log(await page.locator('#item_5_title_link').textContent())

})

test("Rahul Shetty website", async({page})=>{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const username=page.locator("#username");
const password=page.locator("[type='password']");
const submit = page.locator("[name='signin']");
const card=page.locator(".card-body a")

await username.fill("rahulshettyacademy");
await password.fill("Learning@830$3mK2");
await submit.click();

// const First_card=await card.first().textContent()
// console.log(First_card)

// WaitFor() is used to explicitly wait for the element's text content to be displayed.
// Playwright does not provide auto-waiting for allTextContents(), so we use an explicit wait
// to ensure the list/array of text values is available before retrieving them.
await card.first().waitFor();
const allcards=await card.allTextContents();
console.log(allcards);


// ---------------------------------------––
await page.goto("https://rahulshettyacademy.com/client/")
const C_username=page.locator("[formcontrolname='userEmail']")
const C_password=page.locator("#userPassword")
const C_login=page.locator(".login-btn")

console.log("Client Page Script Running")
await C_username.fill("blkkgh@olipii.com")
await C_password.fill("Abcd@1234")
await C_login.click()

// WaitFor() is used to explicitly wait for the element's text content to be displayed.
// Playwright does not provide auto-waiting for allTextContents(), so we use an explicit wait
// to ensure the list/array of text values is available before retrieving them.
await page.locator(".card-body").first().waitFor();
console.log(await page.locator(".card-body").allTextContents());
})