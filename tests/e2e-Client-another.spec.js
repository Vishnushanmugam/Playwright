const {test, expect} = require ('@playwright/test');


test ("E2E",async({page})=>{
await page.goto("https://rahulshettyacademy.com/client/")

// -------Login Section------
const C_username=page.getByPlaceholder("email@example.com")
const C_password=page.getByPlaceholder("enter your passsword")
const Email="blkkgh@olipii.com"
const C_login=page.getByText('Login')
await C_username.fill(Email)
await C_password.fill("Abcd@1234")
await C_login.click()

// -----Product Listing Section --------------

//The "waitForLoadState('networkidle')" is a method is used to wait until network activity becomes idle.
await page.waitForLoadState('networkidle')

await page.locator(".card-body").filter({hasText:'iphone 13 pro'}).getByRole('button',{name:" Add To Cart"}).click()

await page.getByRole('listitem').getByRole('button',{name:'Cart'}).click();

// ------Cart Section-------
await page.locator("div li").first().waitFor();
const productName='iphone 13 pro';
await expect(page.getByText(productName)).toBeVisible();
await page.getByRole("button",{name:'Checkout'}).click();

// --------Personal Information--------
await expect(page.getByText("Payment Method ")).toBeVisible();

// -----Name on Card Section --------
await page.locator(".field.small input").first().fill("456");
await page.locator('.field input').nth(2).fill("Vishnu");

// ---Coupon Section---
await page.locator("input[name='coupon']").fill("rahulshettyacademy")
await page.getByRole("button",{name:'Apply Coupon'}).click()
await expect(page.getByText("* Coupon Applied")).toBeVisible()

// Verifying the same Email is displaying in the Shipping Information Section
await expect(page.getByText(Email).first()).toHaveText(Email);

// ----------Shipping Information Section---------
const countryinput= page.getByPlaceholder("Select Country");
await countryinput.click(); //Ensure before type the value in the input-box
await countryinput.pressSequentially("ind", { delay: 150 });

// Waiting for the dorpdown is visible

await page.getByRole('button',{name:'India'}).nth(1).click();

await page.getByText("Place Order").click();
// ------Thankyou for the order Section---------
await expect (page.getByText("Thankyou for the order.")).toBeVisible();

// ------Grabing the Order I'd---------
const order_id=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();

// ------Landing Order Section---------
await page.getByRole('button',{name:'ORDER'}).first().click();
// Filtering the Order I'd and View button
const OrderRow= page.getByRole('row').filter({hasText: order_id.split(' ')[2]});
await OrderRow.getByRole('button',{name:'View'}).click();

const OrderId = await page.locator(".col-text").textContent();
await expect (order_id.includes(OrderId)).toBeTruthy();
await expect( page.getByText('Thank you for Shopping With Us')).toBeVisible();
await expect( page.locator(".email-title")).toBeVisible();
})