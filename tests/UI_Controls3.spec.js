const {test, expect} = require('@playwright/test')

test("Navigations",async({page})=>{
await page.goto("https://google.com");
await page.goto('https://github.com');
await page.goBack();
await page.goForward();
});

test("Ui_controls",async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await expect(page.getByPlaceholder('Hide/Show Example')).toBeVisible();
await page.locator("#hide-textbox").click()
await expect(page.getByPlaceholder('Hide/Show Example')).toBeHidden();
});

// JavaScript Popup window handlings
test("popups", async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
page.on('dialog',dialog=>dialog.accept()); //dismiss() for cancel the popup, //accept() for ok the popup
await page.locator("#confirmbtn").click();
});

test ("Prompt Popup", async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const Pro_Name='John'
page.on('dialog',dialog=>dialog.accept(Pro_Name));
await page.getByRole('button', { name: 'Prompt Alert' }).click();
await expect(page.getByText(`Hello ${Pro_Name}! How are you today?`));
})

// When two elements match the same locator but only one is visible, use the :visible pseudo-selector
test("IFrame",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const framePage=page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck= await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1])
})