import { expect } from "@playwright/test";

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator("#username");
    this.password = page.locator("#password");
    this.loginBtn = page.locator("#submit");
    this.successMsg = page.locator("text=Logged In Successfully");
    this.errorMsg = page.locator("#error");
  }

  async navigate() {
    await this.page.goto("https://practicetestautomation.com/practice-test-login/");
  }

  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }
}
