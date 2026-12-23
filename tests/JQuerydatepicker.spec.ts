import { test, expect, Locator, Page } from "@playwright/test";

async function selectDate(targetYear: string, targetMonth: string, targetDate: string, page: Page, isFeature: boolean) {
    while (true) {
        const currentMonth = await page.locator(".ui-datepicker-month").textContent();
        const currentYear = await page.locator(".ui-datepicker-year").textContent();

        if (currentMonth === targetMonth && currentYear == targetYear) {
            break;
        }
        if (isFeature) {
            //Future
            await page.locator(".ui-datepicker-next").click();
        } else {
            //Past
            await page.locator(".ui-datepicker-prev").click();
        }
    }

    const allDates = await page.locator('.ui-datepicker-calendar td').all();
    for (let dt of allDates) {
        const dateText = await dt.innerText();
        if (dateText === targetDate) {
            await dt.click();
            break;
        }
    }
}




test("JQuery data picker", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dataInput: Locator = page.locator("#datepicker");
    await expect(dataInput).toBeVisible();
    //using fill() method
    //dataInput.fill("06/20/2026");//mm/dd/yyyy

    await dataInput.click();//open the data picker
    //Select feature target data
    // const year = "2027";
    // const month = "May";
    // const date = "25";

    //Select past target data
    const year = "2021";
    const month = "May";
    const date = "25";

    //feature
    // await selectDate(year, month, date, page, true);
    await selectDate(year, month, date, page, false);
    const expectedDate = "05/25/2021";
    await expect(dataInput).toHaveValue(expectedDate);


    //Approch2
    // await page.locator('.ui-datepicker-calendar td:not(.ui-datepicker-other-month) a')
    //     .filter({ hasText: new RegExp(`^${date}$`) })
    //     .click();

    // await expect(dataInput).toHaveValue("05/20/2027");

});