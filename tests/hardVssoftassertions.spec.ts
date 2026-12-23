import {test,expect} from "@playwright/test";

test("Hard and soft assertions",async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    /*//Hard assertions: If assertion is failed termited the code
    expect(page).toHaveTitle("Demo Web Shop");
    expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    const log= await page.locator("img[alt='Tricentis Demo Web Shop']");
    expect(log).toBeVisible();
    */

    //Soft assertions-->if one assertion is failed continue theexecution for remanining code
    expect.soft(page).toHaveTitle("Demo Web Shop2");
    expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");
    const log= await page.locator("img[alt='Tricentis Demo Web Shop']");
    expect.soft(log).toBeVisible();

    await page.waitForTimeout(5000);

})