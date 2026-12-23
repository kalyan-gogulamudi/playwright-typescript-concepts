import { test, expect, Page } from "@playwright/test";

async function selectDate(page: Page, year: string, month: string, day: string) {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const monthIdx = monthNames.indexOf(month);
  if (monthIdx === -1) {
    throw new Error(`Invalid month name: "${month}"`);
  }

  if (!(await page.getByRole("grid").first().isVisible())) {
    await page.getByTestId("searchbox-dates-container").click();
    await page.waitForTimeout(500);
    const calendarTab = page.getByRole("tab", { name: "Calendar" });
    if (await calendarTab.isVisible() && await calendarTab.getAttribute("aria-selected") !== "true") {
      await calendarTab.click();
    }
  }
  await expect(page.getByRole("grid").first()).toBeVisible();

  const dayNumber = day.padStart(2, "0");
  const dateGrid = page.getByRole("grid", { name: `${month} ${year}`, exact: true });
  const dateCell = dateGrid
    .getByRole("checkbox", {
      name: new RegExp(`${month} ${Number(dayNumber)}, ${year}$`),
    });

  // Booking.com renders 2 months at once; navigate up to 18 months max to avoid infinite loops
  for (let i = 0; i < 18; i++) {
    if (await dateCell.isVisible()) {
      break;
    }

    const navButton = page.getByRole("button", { name: "Next month" });

    await expect(navButton).toBeEnabled();
    await navButton.click();
  }

  await expect(dateCell).toBeVisible();
  await expect(dateCell).toBeEnabled();
  await dateCell.check();
}

test("Booking.com date picker test - check-in and check-out", async ({ page }) => {
  // Automatically dismiss the sign-in popup whenever it appears asynchronously
  await page.addLocatorHandler(
    page.getByRole("button", { name: "Dismiss sign-in info." }),
    async (dismissBtn) => {
      await dismissBtn.click();
    }
  );

  // Use default 'load' / 'domcontentloaded' instead of 'networkidle' on heavy sites
  await page.goto(
    "https://www.booking.com/?lang=en-us&checkin=2027-06-20&checkout=2027-07-25",
    { waitUntil: "domcontentloaded" }
  );

  const datesContainer = page.getByTestId("searchbox-dates-container");

  // Verify both selected dates are reflected in the search bar
  await expect(datesContainer).toContainText("Jun 20");
  await expect(datesContainer).toContainText("Jul 25");
  console.log("=============test is done=============")
});