import { test, expect, Locator } from "@playwright/test"


test("Multi Select drop down demo", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    //1. select option from drop down
    //await page.locator("#colors").selectOption(['Red','Blue','Green']); //using visible text
    // await page.locator("#colors").selectOption(['red','white','green']); //using value attribute
    // await page.locator("#colors").selectOption([{label:'red'},{label:'white'}]); //using label
    //await page.locator("#colors").selectOption([{ index: 1 }, { index: 3 }, { index: 5 }]); //using label


    //2. check number of options in the dropdown
    const dropdownOption: Locator = page.locator("#colors>option");
    await expect(dropdownOption).toHaveCount(7);

    //3. check an  option present in the drop down
    const optionsText:string[] = (await dropdownOption.allTextContents()).map(text =>text.trim());
    console.log(optionsText)
    expect(optionsText).toContain("Yellow");

    //4. printing options from the drp down
    for(const option of optionsText){
        console.log(option);
    }


    

    await page.waitForTimeout(5000);



});
