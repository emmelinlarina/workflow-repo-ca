import { test, expect } from "@playwright/test";

test("Navigates to venue details page from home", async ({ page }) => {
  await page.goto("/");

  const firstVenueLink = page.locator('a[href*="/venue"]').first();
  await expect(firstVenueLink).toBeVisible({ timeout: 30000 });

  await firstVenueLink.click();

  await expect(page.locator("h1, h2")).toContainText("Venue details");
});
