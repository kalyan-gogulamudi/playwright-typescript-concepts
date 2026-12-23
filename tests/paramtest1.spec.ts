import { test, expect } from "@playwright/test";

const searchItems: string[] = ["laptop", "Gift card", "smartphone", "monitor"];


//for of loop
// for (const item of searchItems) {
//     test(`search test for ${item}`, async ({ page }) => {
//         await page.goto("https://demowebshop.tricentis.com/");
//         await page.locator("#small-searchterms").fill(item);
//         await page.locator("input[value='Search']").click();

//         const firstResult = page.locator("h2 a").nth(0);
//         if (await firstResult.count()) {
//             await expect(firstResult).toContainText(item, {
//                 ignoreCase: true,
//             });
//         } else {
//             await expect(
//                 page.getByText("No products were found that matched your criteria."),
//             ).toBeVisible();
//         }
//     });
// }

//using forEach function
// searchItems.forEach((item) => {
//     test(`search test for ${item}`, async ({ page }) => {
//         await page.goto("https://demowebshop.tricentis.com/");
//         await page.locator("#small-searchterms").fill(item);
//         await page.locator("input[value='Search']").click();

//         const firstResult = page.locator("h2 a").nth(0);
//         if (await firstResult.count()) {
//             await expect(firstResult).toContainText(item, {
//                 ignoreCase: true,
//             });
//         } else {
//             await expect(
//                 page.getByText("No products were found that matched your criteria."),
//             ).toBeVisible();
//         }
//     });
// })


//describe
test.describe("Searching tems", async () => {
    searchItems.forEach((item) => {
        test(`search test for ${item}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/");
            await page.locator("#small-searchterms").fill(item);
            await page.locator("input[value='Search']").click();

            const firstResult = page.locator("h2 a").nth(0);
            if (await firstResult.count()) {
                await expect(firstResult).toContainText(item, {
                    ignoreCase: true,
                });
            } else {
                await expect(
                    page.getByText("No products were found that matched your criteria."),
                ).toBeVisible();
            }
        });
    });
});
    