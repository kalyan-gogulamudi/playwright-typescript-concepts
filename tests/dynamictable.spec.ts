import { test, expect, Locator } from "@playwright/test"

test("Dynamic table", async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const table: Locator = page.locator("table.table tbody");
    await expect(table).toBeVisible();
    // Select all the rows, then find number of rows
    const rows: Locator[] = await table.locator("tr").all();
    const rowCount = rows.length;
    expect(rowCount).toBe(4);

    // Step 1: for Chrome process, get the CPU load
    // Read each row to check Chrome presence
    let cpuLoad = '';
    for (const row of rows) {
        const processName: string = await row.locator("td").nth(0).innerText();
        if (processName === "Chrome") {
            //const cpuLoad = await row.locator("td", { hasText: "%" }).innerText();
            //Or
            const cpuLoad = await row.locator('td:has-text("%")').innerText();
            console.log("CPU load of Chrome: " + cpuLoad);
            break;
        }

    }

    //step2 compare it with value in the yellow label
    let yellowBoxtext: string = await page.locator("#chrome-cpu").innerText();
    console.log("Chrome CPU load from yellow Box: " + yellowBoxtext);

    if (yellowBoxtext.includes(cpuLoad)) {
        console.log("CPU load of chrome is equal");
    } else console.log("CPU load of chrome is NOT equla ");

    expect(yellowBoxtext).toContain(cpuLoad);

    await page.waitForTimeout(5000);
});