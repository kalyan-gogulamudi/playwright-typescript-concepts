import { test, expect, Locator } from "@playwright/test"


test("Static table", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table: Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    //1. count number of row in table
    const rows: Locator = page.locator("table[name='BookTable'] tr");
    await expect(rows).toHaveCount(7);

    const rowCount = await rows.count();
    console.log("number of rows in a table: " + rowCount);
    expect(rowCount).toBe(7);

    // 2 count number of Columns
    const headerCells: Locator = rows.first().locator("th");
    await expect(headerCells).toHaveCount(4);

    const columnCount = await headerCells.count();
    expect(columnCount).toBe(4);

    //3 Read all data from 2nd row
    const secondRowCells: Locator = rows.nth(2).locator("td");
    const secondRowText = await secondRowCells.allInnerTexts();
    console.log("Second row data :" + secondRowText);
    await expect(secondRowCells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);

    console.log("Printing 2nd row data...");
    for (let text of secondRowText) {
        console.log(text);
    }

    //4. Read all data from table
    const allRowData = await rows.all();
    console.log("Book Name Author Subject Price:");
    for (let row of allRowData.slice(1)) { // skip header row
        const cols = await row.locator('td').allInnerTexts();
        console.log(cols.join('\t'));
    }

    //5 print books names where Author is Mukesh
    console.log("-------Books written by Mukesh-----");
    const mukeshBooks: string[] = [];
    for (let row of allRowData.slice(1)) {
        const cells = await row.locator('td').allInnerTexts();
        const author = cells[1];
        const book = cells[0];
        if (author === 'Mukesh') {
            console.log(`${author} \t ${book}`);
            mukeshBooks.push(book);
        }
    }

    expect(mukeshBooks).toHaveLength(2);

    //6 Calculate total value of all Books
    console.log("*****Calculating all cells data ******")
    let totalPrice = 0
    for (let row of allRowData.slice(1)) {
        const cells = await row.locator('td').allInnerTexts();
        const price = cells[3];
        totalPrice = totalPrice+parseInt(price);

    }
    console.log("Total price: "+totalPrice)
    expect(totalPrice).toBe(7100);
});