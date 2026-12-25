//Learn User-Facing Locators

const{test, expect} =require('@playwright/test'); 

test('Special Locators',async({page})=>{
await page.goto('https://rahulshettyacademy.com/angularpractice/')

await page.locator(".form-group [name='name']").fill('vishnu'); //The getBy method won't work to input fields.
await page.locator("[name='email']").fill("blkkgh@olipii.com");

//If the input filed have placeholder option, we can use the GetByPlaceholder method and access the input locaton
await page.getByPlaceholder("Password").fill("Abcd"); 

// When the lable is checkbox or radiobutton, we can access the location using the method getByLable.
await page.getByLabel("Check me out if you Love IceCreams!").check();
await page.getByLabel("Gender").selectOption("Female");
await page.getByLabel("Student").click();

// When we clicking the button, links, img, srolling. We can access the elements using GetByRole method.
await page.getByRole("button",{name:"Submit"}).click();

// The GetByText is a method, check in that page contains that text value
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
await page.getByRole("link",{name:'shop'}).click();

// This is alternative method selecting one particullar value from the list of values. (Previously we using iteration method use to grab one particular value)
await page.locator('app-card').filter({hasText:'Blackberry'}).getByRole('button').click();


})