import { test, expect } from "@playwright/test";

test("Navigates to venue details page from home", async ({ page }) => {
  await page.goto("/");

  const firstVenueLink = page.locator('a[href*="/venue"]').first();
  await expect(firstVenueLink).toBeVisible();

  await firstVenueLink.click();

  await expect(page).toHaveURL(/\/venue/);


  await expect(page.locator("h1")).toContainText("Venue details");

});
