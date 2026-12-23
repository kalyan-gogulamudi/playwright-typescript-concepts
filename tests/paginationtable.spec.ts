import { test, expect, Locator } from "@playwright/test";


test("Read data from all the pages", async ({ page }) => {
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    let hasmorePages = true;
    while (hasmorePages) {
        const rows = await page.locator("#example tbody tr").all();
        for (let row of rows) {
            console.log(await row.innerText());

        }
        await page.waitForTimeout(3000);

        //button[aria-lable='Next']
        //button[aria-controls='example']:has-text(">")
        //button[aria-controls='example']:nth-child(9)

        const nextButton: Locator = page.locator("button[aria-label='Next']");
        const isDisabled = await nextButton.getAttribute("class"); //dtpaging-button disabled next

        if (isDisabled?.includes("disabled")) {
            hasmorePages = false;
        } else {
            await nextButton.click();
        }
    }

});


test("Filter the rows and check the rows count", async ({ page }) => {
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    const dropdown: Locator = page.locator("#dt-length-0");
    await dropdown.selectOption({ label: '25' });

    //Approch1
    const rows = await page.locator("#example tbody tr").all();
    expect(rows.length).toBe(25);

    //Approch2
    const rows2 = page.locator("#example tbody tr");
    await expect(rows2).toHaveCount(25);

});


test.only("Searching data from table", async ({ page }) => {
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    const searchbox: Locator = page.locator("#dt-search-0");
    await searchbox.fill("Paul Byrd");

    const rows = page.locator("#example tbody tr");
    await page.waitForTimeout(5000);

    //Approch1
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("Paul Byrd");

    //Approch2
    const rows2:Locator[] = await page.locator("#example tbody tr").all();
    let count=rows2.length;
    console.log("count ..."+count);
    if(count>0){
        let matchCount=false;
        for(let row of rows2){
           const text =await row.innerText();
           if((await text).includes("Paul Byrd")){
              matchCount =true;
              console.log("Record Found..."+text);
              break;
           }
           expect(matchCount).toBe(true);
        }
    }else{
        console.log("No record Found");
    }

});
