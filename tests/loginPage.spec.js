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
    await userName.fill("");
    await userName.fill("standard_user")
    await Submit.click()
}else{
    console.log("Login Success")
}
    console.log(await page.locator('#item_4_title_link').textContent())
    console.log(await page.locator('#item_5_title_link').textContent())

})

