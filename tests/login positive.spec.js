import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";

test("TC01 - Valid login should show success message", async ({ page }) => {
  const login = new LoginPage(page);

  await login.navigate();
  await login.login("student", "Password123");

  await expect(login.successMsg).toBeVisible();
});

test("TC02 - Login button should be enabled when fields filled", async ({ page }) => {
  const login = new LoginPage(page);

  await login.navigate();
  await login.username.fill("student");
  await login.password.fill("Password123");
  
  // Wait for button state to update
  await page.waitForTimeout(500);

  await expect(login.loginBtn).toBeEnabled();
});
