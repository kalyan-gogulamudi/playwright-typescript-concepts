import { test, expect, Locator } from "@playwright/test"


test("Single Select drop down demo", async ({ page }) => {

    //1. select option from drop down
    await page.goto("https://testautomationpractice.blogspot.com/");

    //await page.locator("#country").selectOption("India"); //using text
    // await page.locator("#country").selectOption({value:'uk'}); //using value attribute
    // await page.locator("#country").selectOption({label:'India'}); //using lable
    // await page.locator("#country").selectOption({ index: 2 }); //using index


    //2. check number of options in the dropdown
    const dropdownOption: Locator = page.locator("#country>option");
    await expect(dropdownOption).toHaveCount(10);

    //3. check an  option present in the drop down
    const optionsText:string[] = (await dropdownOption.allTextContents()).map(text =>text.trim());
    console.log(optionsText)
    expect(optionsText).toContain("Japan");
 

    //4. printing options from the drp down
    for(const option of optionsText){
        console.log(option);
    }

    await page.waitForTimeout(5000);



});
