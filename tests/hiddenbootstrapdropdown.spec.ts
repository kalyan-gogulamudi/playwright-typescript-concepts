import { test, expect, Locator } from "@playwright/test"

test("Bootstrap hidden drop down", async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //Login steps
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    //click on the PIM
    await page.getByRole("link", { name: "PIM", exact: true }).click();

    //clicked on job title drop down
    await page.locator("form i").nth(2).click();
    await page.waitForTimeout(5000);

    //capture all the options from drop down
    const options: Locator = await page.locator("div[role='listbox'] span");
    const count: number = await options.count();
    console.log("Number of Options in a dropdown ==>"+count);

    //print all the options
    console.log("Printing all the options.........")
    for(let i=0;i<count;i++){
        console.log(await options.nth(i).textContent());
    }

    //Select/click on option
    for(let i=0;i<count;i++){
        const text=await options.nth(i).textContent();
        if(text=='Automaton Tester'){
            await options.nth(i).click();
            console.log("specfic option is clicked::"+text);
            break;
        }else{
            console.log(" ===specific option is not selected===== ")
        }
    }



});