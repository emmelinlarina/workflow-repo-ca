import { test, expect } from "@playwright/test";

test.describe("Login", () => {
  test("User can successfully log in with valid credentials", async ({ page }) => {
    const email = process.env.VITE_LOGIN_EMAIL;
    const password = process.env.VITE_LOGIN_PASSWORD;


    if (!email || !password) {
      throw new Error("Missing VITE_LOGIN_EMAIL or VITE_LOGIN_PASSWORD in your .env file");
    }

    await page.goto("/login/");

    await page.fill('input[name="email"]', email);
    await page.fill('input[name="password"]', password);

    await page.click('button[type="submit"]');


    await expect(page).not.toHaveURL(/\/login\/?/);
  });

  test("User sees an error message with invalid credentials", async ({ page }) => {
    await page.goto("/login/");

    await page.fill('input[name="email"]', "wrong@example.com");
    await page.fill('input[name="password"]', "wrongpassword");

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/\/login\/?/);
  });
});
