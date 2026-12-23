import { test, expect } from "@playwright/test";
import * as fs from "node:fs";
import * as path from "node:path";
import { parse } from "csv-parse/sync";

type LoginData = {
    email: string;
    password: string;
    validity: "valid" | "invalid";
};

//Reading data from csv
const csvPath = path.join(process.cwd(), "testdata", "data.csv");
const fileContent = fs.readFileSync(csvPath, "utf-8");
const records: LoginData[] = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
});

//main test
test.describe('Login test', () => {
    for (const { email, password, validity } of records) {
        test(`Login test - ${email || "empty credentials"} - ${validity}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");

            // Fill login form
            await page.locator("#Email").fill(email);
            await page.locator("#Password").fill(password);
            await page.locator('input[value="Log in"]').click();

            if (validity.toLowerCase() === "valid") {
                // Assert logout link is visible - indicates successful login
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });
            } else {
                // Assert error message is visible
                const errorMessage = page.locator(".validation-summary-errors");
                await expect(errorMessage).toBeVisible({ timeout: 5000 });

                // Assert user is still on the login page
                await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
            }
        });
    }
});



