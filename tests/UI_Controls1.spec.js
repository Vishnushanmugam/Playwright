const {test, expect} =require ('@playwright/test')

//Learning the Dropdowns, Check-Box, Changing Tabs
test ('UI Controls', async({page})=>{
 
    const link=page.locator("[href*='documents-request']")
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator(".radiotextsty").last().click();
    await page.locator('#okayBtn').click();
    const dropdown= page.locator("select.form-control");
    await dropdown.selectOption("teach");
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
    // Checking that the check-box is checked, it has false, the statement will be false
    // When the await is using inside of the expect, the condition going to validate inside in the expect.
    expect (await page.locator('#terms').isChecked()).toBeFalsy();
    await expect(link).toHaveAttribute("class","blinkingText")


})

test ('Child Tab Opening', async({browser})=>{
    const context = await browser.newContext()
    const page= await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const link=page.locator("[href*='documents-request']")

    //The Parent is "page" tab, child is "NewPage" tab. The Promise.all is wait untill all the steps going to pass.
    //The "WaitForEvent" is a method that allow you to wait for a specific event to occur on a target like (page, event, frame)

    const [newPage]=await Promise.all([       
        context.waitForEvent('page'),
        link.click()
    ])

    const content= await newPage.locator('.red').textContent();

    console.log(content);   


    const content_split = content.split('@');
    const mail_domain=content_split[1].split(" ")[0];
    // console.log(mail_domain);

    await page.locator("#username").fill(mail_domain);
    // await page.pause()
    console.log(await page.locator("#username").textContent());
    console.log(await page.locator("#username").inputValue());
})