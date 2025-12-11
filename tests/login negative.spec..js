import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";

test("TC03 - Invalid username should show error message", async ({ page }) => {
  const login = new LoginPage(page);

  await login.navigate();
  await login.login("wrongUser", "Password123");

  await expect(login.errorMsg).toContainText("Your username is invalid!");
});

test("TC04 - Invalid password should show error message", async ({ page }) => {
  const login = new LoginPage(page);

  await login.navigate();
  await login.login("student", "wrongPass");

  await expect(login.errorMsg).toContainText("Your password is invalid!");
});
